package com.dermassist.backend.Common;

import com.dermassist.backend.Common.DTO.TenantsDetails;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;

@Component
public class TenantContext {

    public Long requireHospitalId(){
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();

        if(authentication == null || !authentication.isAuthenticated()){
            throw new AccessDeniedException("Authentication required");

        }

        Object details = authentication.getDetails();

        if(details instanceof TenantsDetails tenantsDetails){
            return tenantsDetails.hospitalId();
        }

        if(authentication.getPrincipal() instanceof TenantsDetails tenantsDetails){
            return tenantsDetails.hospitalId();
        }
        throw new AccessDeniedException("Hospital tenant context not found");
    }
}
