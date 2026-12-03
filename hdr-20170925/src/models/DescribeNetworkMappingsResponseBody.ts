// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeNetworkMappingsResponseBodyNetworkMappingsNetworkMapping extends $dara.Model {
  /**
   * @remarks
   * The error code for inconsistent mappings, in the form of an i18n error code key. This field is not returned by the current query operation.
   * 
   * @example
   * hdr.networkMapping.primaryNetworkNotExist
   */
  errorCode?: string;
  /**
   * @remarks
   * The parameters associated with the error code, in JSON string format, used to populate placeholders in the error message. This field is not returned by the current query operation.
   * 
   * @example
   * {"primaryNetworkName":"vsw-A"}
   */
  errorParams?: string;
  /**
   * @remarks
   * The network mapping ID.
   * 
   * @example
   * nm-000lzfxh3rh93zxxz39h
   */
  networkMappingId?: string;
  /**
   * @remarks
   * The infrastructure ID of the primary site. Used for non-cloud disaster recovery.
   * 
   * @example
   * is-000ycsaug4umgcaacgmu
   */
  primaryInfrastructureId?: string;
  /**
   * @remarks
   * The vSwitch details of the primary site.
   * 
   * @example
   * {\"name\":\"abc\"}
   */
  primaryNetworkDetail?: string;
  /**
   * @remarks
   * The vSwitch ID of the primary site.
   * 
   * @example
   * vsw-bp1fzplnv9tjfhp3nd9
   */
  primaryNetworkId?: string;
  /**
   * @remarks
   * The vSwitch name of the primary site.
   * 
   * @example
   * vsw-A
   */
  primaryNetworkName?: string;
  /**
   * @remarks
   * The infrastructure ID of the secondary site. Used for non-cloud disaster recovery.
   * 
   * @example
   * is-0005jzh1nb1tnjhhjnt1
   */
  secondaryInfrastructureId?: string;
  /**
   * @remarks
   * The vSwitch details of the secondary site.
   * 
   * @example
   * {\"name\":\"abc\"}
   */
  secondaryNetworkDetail?: string;
  /**
   * @remarks
   * The vSwitch ID of the secondary site.
   * 
   * @example
   * vsw-j6cqa0wy6k4uqs0eyok
   */
  secondaryNetworkId?: string;
  /**
   * @remarks
   * The vSwitch name of the secondary site.
   * 
   * @example
   * vsw-B
   */
  secondaryNetworkName?: string;
  /**
   * @remarks
   * The site pair ID.
   * 
   * @example
   * s-0007l1j3pd3vpljjlpv3
   */
  sitePairId?: string;
  /**
   * @remarks
   * The mapping consistency status. Valid values:
   * - compliant: Consistent.
   * - notcompliant: Inconsistent.
   * - creating: Creating.
   * 
   * @example
   * compliant
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      errorCode: 'ErrorCode',
      errorParams: 'ErrorParams',
      networkMappingId: 'NetworkMappingId',
      primaryInfrastructureId: 'PrimaryInfrastructureId',
      primaryNetworkDetail: 'PrimaryNetworkDetail',
      primaryNetworkId: 'PrimaryNetworkId',
      primaryNetworkName: 'PrimaryNetworkName',
      secondaryInfrastructureId: 'SecondaryInfrastructureId',
      secondaryNetworkDetail: 'SecondaryNetworkDetail',
      secondaryNetworkId: 'SecondaryNetworkId',
      secondaryNetworkName: 'SecondaryNetworkName',
      sitePairId: 'SitePairId',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      errorCode: 'string',
      errorParams: 'string',
      networkMappingId: 'string',
      primaryInfrastructureId: 'string',
      primaryNetworkDetail: 'string',
      primaryNetworkId: 'string',
      primaryNetworkName: 'string',
      secondaryInfrastructureId: 'string',
      secondaryNetworkDetail: 'string',
      secondaryNetworkId: 'string',
      secondaryNetworkName: 'string',
      sitePairId: 'string',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeNetworkMappingsResponseBodyNetworkMappings extends $dara.Model {
  /**
   * @remarks
   * The list of vSwitch mappings.
   */
  networkMapping?: DescribeNetworkMappingsResponseBodyNetworkMappingsNetworkMapping[];
  static names(): { [key: string]: string } {
    return {
      networkMapping: 'NetworkMapping',
    };
  }

  static types(): { [key: string]: any } {
    return {
      networkMapping: { 'type': 'array', 'itemType': DescribeNetworkMappingsResponseBodyNetworkMappingsNetworkMapping },
    };
  }

  validate() {
    if(Array.isArray(this.networkMapping)) {
      $dara.Model.validateArray(this.networkMapping);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeNetworkMappingsResponseBody extends $dara.Model {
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
   * The vSwitch mappings.
   */
  networkMappings?: DescribeNetworkMappingsResponseBodyNetworkMappings;
  /**
   * @remarks
   * The request ID. It is generated and passed through by the POP gateway for troubleshooting.
   * 
   * @example
   * 01A20C92-85F8-8883-9741-74FFCEA51C9B
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the call was successful. If the value is false, the gateway maps the Code and Message to an API error.
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      message: 'Message',
      networkMappings: 'NetworkMappings',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
      networkMappings: DescribeNetworkMappingsResponseBodyNetworkMappings,
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.networkMappings && typeof (this.networkMappings as any).validate === 'function') {
      (this.networkMappings as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

