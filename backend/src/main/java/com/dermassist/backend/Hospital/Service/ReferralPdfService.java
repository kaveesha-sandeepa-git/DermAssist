package com.dermassist.backend.Hospital.Service;

import com.dermassist.backend.Hospital.Dto.ComparisonResponse;
import com.lowagie.text.*;
import com.lowagie.text.pdf.PdfPCell;
import com.lowagie.text.pdf.PdfPTable;
import com.lowagie.text.pdf.PdfWriter;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;

@Service
public class ReferralPdfService {
    public byte[] createReferral(ComparisonResponse comparison) {
        Document document = new Document(PageSize.A4, 36, 36, 36, 36);
        ByteArrayOutputStream output = new ByteArrayOutputStream();
        try {
            PdfWriter.getInstance(document, output);
            document.open();
            Font title = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 16);
            document.add(new Paragraph("DermAssist - Tertiary Oncology Referral Packet", title));
            document.add(new Paragraph("Screening Aid Only - Not a Diagnosis"));
            document.add(Chunk.NEWLINE);

            if (comparison.latestVisit() == null) {
                document.add(new Paragraph("No longitudinal visit data is available."));
            } else {
                var latest = comparison.latestVisit();
                document.add(new Paragraph("Lesion ID: " + latest.lesionId()));
                document.add(new Paragraph("Latest visit: " + latest.visitedAt()));
                document.add(new Paragraph("Capture mode: " + latest.captureMode()));
                document.add(new Paragraph("Diameter: " + format(latest.diameterMm()) + " mm"));
                document.add(new Paragraph("Diameter change: " + format(comparison.diameterDeltaMm()) + " mm"));
                document.add(new Paragraph("Concern level: " + latest.concernLevel()));
                document.add(new Paragraph("Top class: " + latest.topClass()));
                document.add(new Paragraph("Inference: " + (latest.simulated()
                        ? "SIMULATED" : "ONNX model")));

                PdfPTable probabilities = new PdfPTable(2);
                probabilities.setWidthPercentage(100);
                probabilities.addCell(header("Class"));
                probabilities.addCell(header("Probability"));
                if (latest.probs() != null) {
                    latest.probs().forEach((name, value) -> {
                        probabilities.addCell(name == null ? "-" : name);
                        probabilities.addCell(format(value));
                    });
                }
                document.add(probabilities);
                document.add(Chunk.NEWLINE);

                document.add(new Paragraph("Deterministic risk-fusion audit"));
                if (latest.fusionAudit() != null) {
                    Object rules = latest.fusionAudit().get("ruleBreakdown");
                    document.add(new Paragraph(rules == null ? "No audit data" : rules.toString()));
                }
                document.add(Chunk.NEWLINE);
                document.add(new Paragraph("Clinical guideline citations"));
                if (latest.ragCitations().isEmpty()) {
                    document.add(new Paragraph("No citations retrieved."));
                } else {
                    for (var citation : latest.ragCitations()) {
                        document.add(new Paragraph("- " + citation));
                    }
                }
            }
            document.add(Chunk.NEWLINE);
            document.add(new Paragraph("Recommended action: urgent dermatology/oncology review according to local clinical pathway."));
            document.close();
            return output.toByteArray();
        } catch (Exception e) {
            throw new IllegalStateException("Could not generate referral PDF", e);
        }
    }

    private PdfPCell header(String text) {
        PdfPCell cell = new PdfPCell(new Phrase(text));
        return cell;
    }

    private String format(Double value) {
        return value == null ? "N/A" : String.format(java.util.Locale.ROOT, "%.2f", value);
    }

    private String format(Object value) {
        if (value instanceof Number number) return String.format(java.util.Locale.ROOT, "%.3f", number.doubleValue());
        return value == null ? "-" : value.toString();
    }
}
