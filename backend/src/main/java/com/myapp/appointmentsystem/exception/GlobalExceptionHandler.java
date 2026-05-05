package com.myapp.appointmentsystem.exception;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;


@RestControllerAdvice
public class GlobalExceptionHandler {

	@ExceptionHandler(ResponseStatusException.class)
	public ResponseEntity<ApiError> handleResponseStatusException(ResponseStatusException ex) {

	    ApiError error = new ApiError(
	            ex.getStatusCode().value(),
	            ex.getReason()
	    );

	    return ResponseEntity
	            .status(ex.getStatusCode())
	            .body(error);
	}
	
	 	
	@ExceptionHandler(Exception.class)
	public ResponseEntity<ApiError> handleGenericException(Exception ex) {

	    ApiError error = new ApiError(
	            HttpStatus.INTERNAL_SERVER_ERROR.value(),
	            "Unexpected error occurred"
	    );

	    return new ResponseEntity<>(error, HttpStatus.INTERNAL_SERVER_ERROR);
	}

	
}
