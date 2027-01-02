package com.dermassist.backend.Common;

public class AccessDeniedException  extends  RuntimeException{

    public AccessDeniedException(String message){
        super(message);
    }

}
