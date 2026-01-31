package com.travelplanner.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class UserRequest {
    @Email(message = "Email must be valid")
    private String email;

    private String username;

    @Size(min = 8, message = "Password must be at least 8 characters")
    private String password;

}
