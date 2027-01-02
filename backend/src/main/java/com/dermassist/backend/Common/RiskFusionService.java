package com.dermassist.backend.Common;

import com.dermassist.backend.Common.DTO.RiskFusionResult;
import com.dermassist.backend.Common.DTO.RiskRule;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;


@Service
public class RiskFusionService {

    public RiskFusionResult fuse(
            Map<String, Double> probs,
            boolean evolution,
            boolean borderOrMultipleColors,
            boolean bleedingOrNonHealing,
            Double diameterDeltaMm) {
        List<RiskRule> rules = new ArrayList<>();

        int score = 0;

        double malignant = getProbs(probs, "Melanoma")
                + getProbs(probs, "BCC")
                + getProbs(probs, "SCC");

        int visualScore;

        if (malignant >= 0.50) {
            visualScore = 4;
        } else if (malignant >= 0.20) {
            visualScore = 2;
        } else {
            visualScore = 0;
        }

        score += visualScore;

        rules.add(
                new RiskRule(
                        "Visual AI malignant probability",
                        String.format("%.3f", malignant),
                        visualScore

                )
        );

        if (evolution || (diameterDeltaMm != null && diameterDeltaMm >= 1.0)) {
            score += 2;

            rules.add(
                    new RiskRule(
                            "Evolution / growth",
                            "changed=yes or delta>=1.0mm",
                            2
                    )
            );


        }

        if (borderOrMultipleColors) {
            score += 1;

            rules.add(
                    new RiskRule(
                            "Border / multiple colors",
                            "yes",
                            1
                    )
            );

        }

        if (bleedingOrNonHealing) {
            score += 3;

            rules.add(
                    new RiskRule(
                            "Bleeding / oozing / non - bleeding",
                            "yes",
                            3
                    )
            );
        }

        if (getProbs(probs, "Actinic Keratosis") >= 0.40 && malignant >= 0.20) {
            score += 1;

            rules.add(
                    new RiskRule(
                            "Actinic / precancerous context",
                            "AK probability>=0.40",
                            1
                    )
            );
        }

        String concern = score <= 1
                ? "LOW"
                : score <= 4
                ? "MODERATE"
                : "HIGH";


        return new RiskFusionResult(
                concern,
                score,
                malignant,
                rules

        );
    }

    private double getProbs(Map<String, Double> prob, String key) {

        if(prob == null){
            return 0.0;
        }

        return prob.entrySet().stream()
                .filter(
                        e -> e.getKey().equalsIgnoreCase(key)
                )
                .map(Map.Entry::getValue)
                .findFirst()
                .orElse(0.0);


    }

}
