// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeZoneMappingsResponseBodyZoneMappingsZoneMapping extends $dara.Model {
  /**
   * @remarks
   * The creation time in ISO 8601 format.
   * 
   * @example
   * 2026-10-15T03:37:11Z
   */
  createTime?: string;
  /**
   * @remarks
   * The ID of the infrastructure at the production site. Used for non-cloud disaster recovery.
   * 
   * @example
   * is-000ycsaug4umgcaacgmu
   */
  primaryInfrastructureId?: string;
  /**
   * @remarks
   * The region of the production site.
   * 
   * @example
   * cn-hangzhou
   */
  primaryRegionId?: string;
  /**
   * @remarks
   * The zone ID of the production site.
   * 
   * @example
   * cn-hongkong-d
   */
  primaryZoneId?: string;
  /**
   * @remarks
   * The zone name of the production site.
   * 
   * @example
   * China North 3 Zone A
   */
  primaryZoneName?: string;
  /**
   * @remarks
   * The ID of the infrastructure at the disaster recovery site. Used for non-cloud disaster recovery.
   * 
   * @example
   * is-0005jzh1nb1tnjhhjnt1
   */
  secondaryInfrastructureId?: string;
  /**
   * @remarks
   * The region of the disaster recovery site.
   * 
   * @example
   * cn-shanghai
   */
  secondaryRegionId?: string;
  /**
   * @remarks
   * The zone ID of the disaster recovery site.
   * 
   * @example
   * cn-hongkong-c
   */
  secondaryZoneId?: string;
  /**
   * @remarks
   * The zone name of the disaster recovery site.
   * 
   * @example
   * Hong Kong Zone B
   */
  secondaryZoneName?: string;
  /**
   * @remarks
   * The ID of the site pair.
   * 
   * @example
   * s-0007l1j3pd3vpljjlpv3
   */
  sitePairId?: string;
  /**
   * @remarks
   * An unused reserved field. The value is always false.
   */
  willCreate?: boolean;
  /**
   * @remarks
   * The ID of the zone mapping.
   * 
   * @example
   * zm-000zdtbvh5vnhdbbdhnv
   */
  zoneMappingId?: string;
  static names(): { [key: string]: string } {
    return {
      createTime: 'CreateTime',
      primaryInfrastructureId: 'PrimaryInfrastructureId',
      primaryRegionId: 'PrimaryRegionId',
      primaryZoneId: 'PrimaryZoneId',
      primaryZoneName: 'PrimaryZoneName',
      secondaryInfrastructureId: 'SecondaryInfrastructureId',
      secondaryRegionId: 'SecondaryRegionId',
      secondaryZoneId: 'SecondaryZoneId',
      secondaryZoneName: 'SecondaryZoneName',
      sitePairId: 'SitePairId',
      willCreate: 'WillCreate',
      zoneMappingId: 'ZoneMappingId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createTime: 'string',
      primaryInfrastructureId: 'string',
      primaryRegionId: 'string',
      primaryZoneId: 'string',
      primaryZoneName: 'string',
      secondaryInfrastructureId: 'string',
      secondaryRegionId: 'string',
      secondaryZoneId: 'string',
      secondaryZoneName: 'string',
      sitePairId: 'string',
      willCreate: 'boolean',
      zoneMappingId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeZoneMappingsResponseBodyZoneMappings extends $dara.Model {
  /**
   * @remarks
   * The list of zone mappings.
   */
  zoneMapping?: DescribeZoneMappingsResponseBodyZoneMappingsZoneMapping[];
  static names(): { [key: string]: string } {
    return {
      zoneMapping: 'ZoneMapping',
    };
  }

  static types(): { [key: string]: any } {
    return {
      zoneMapping: { 'type': 'array', 'itemType': DescribeZoneMappingsResponseBodyZoneMappingsZoneMapping },
    };
  }

  validate() {
    if(Array.isArray(this.zoneMapping)) {
      $dara.Model.validateArray(this.zoneMapping);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeZoneMappingsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The return code. The value is 200 for a successful call, or a numeric string corresponding to the error code for a failed call.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The return message. The value is successful for a successful call, or the error description for a failed call.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The request ID. The ID is generated and passed through by the POP gateway for troubleshooting.
   * 
   * @example
   * 01A20C92-85F8-8883-9741-74FFCEA51C9B
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the call is successful. If the value is false, the gateway maps the response to an API error based on the Code and Message values.
   */
  success?: boolean;
  /**
   * @remarks
   * The zone mappings.
   */
  zoneMappings?: DescribeZoneMappingsResponseBodyZoneMappings;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
      zoneMappings: 'ZoneMappings',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
      requestId: 'string',
      success: 'boolean',
      zoneMappings: DescribeZoneMappingsResponseBodyZoneMappings,
    };
  }

  validate() {
    if(this.zoneMappings && typeof (this.zoneMappings as any).validate === 'function') {
      (this.zoneMappings as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

