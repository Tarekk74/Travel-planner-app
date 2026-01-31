package com.travelplanner.mapper;

import com.travelplanner.dto.DestinationRequest;
import com.travelplanner.dto.DestinationResponse;
import com.travelplanner.entity.Destination;
import org.mapstruct.BeanMapping;
import org.mapstruct.Mapper;
import org.mapstruct.MappingTarget;
import org.mapstruct.NullValuePropertyMappingStrategy;

import java.util.List;

@Mapper(componentModel = "spring")
public interface DestinationMapper {

    Destination toEntity(DestinationRequest request);

    DestinationResponse toResponse(Destination destination);

    List<DestinationResponse> toResponseList(List<Destination> destinations);

    @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
    void updateEntity(
            DestinationRequest request,
            @MappingTarget Destination destination
    );
}
