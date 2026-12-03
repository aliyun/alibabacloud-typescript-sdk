// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSitePairSecurityGroupMappingsResponseBodySecurityGroupMappingsSecurityGroupMapping extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to automatically synchronize security group rules. If the value is true, changes to the rules at the primary site are automatically synchronized to the secondary site. Only the direction from the primary site to the secondary site is supported.
   */
  autoSyncRule?: boolean;
  /**
   * @remarks
   * The error code returned when the mapping is inconsistent. The value is an i18n error code key. This field is not returned by the current query operation.
   * 
   * @example
   * hdr.securityGroupMapping.primarySecurityGroupNotExist
   */
  errorCode?: string;
  /**
   * @remarks
   * The parameters attached to the error code, in JSON string format, used to fill placeholders in the error message. This field is not returned by the current query operation.
   * 
   * @example
   * {"primarySecurityGroupName":"sg-A"}
   */
  errorParams?: string;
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
   * The security group details of the primary site.
   * 
   * @example
   * {\"name\":\"abc\"}
   */
  primarySecurityGroupDetail?: string;
  /**
   * @remarks
   * The security group ID of the primary site.
   * 
   * @example
   * sg-bp11lb79hvf513bp9z
   */
  primarySecurityGroupId?: string;
  /**
   * @remarks
   * The security group name of the primary site.
   * 
   * @example
   * sg-A
   */
  primarySecurityGroupName?: string;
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
   * The security group details of the secondary site.
   * 
   * @example
   * {\"name\":\"abc\"}
   */
  secondarySecurityGroupDetail?: string;
  /**
   * @remarks
   * The security group ID of the secondary site.
   * 
   * @example
   * sg-j6ccwmiks6qgcem0ka
   */
  secondarySecurityGroupId?: string;
  /**
   * @remarks
   * The security group name of the secondary site.
   * 
   * @example
   * sg-B
   */
  secondarySecurityGroupName?: string;
  /**
   * @remarks
   * The security group mapping ID.
   * 
   * @example
   * nm-000s6m4oayoga6446ago
   */
  securityGroupMappingId?: string;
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
   * - compliant: consistent
   * - notcompliant: inconsistent
   * - creating: creating
   * 
   * @example
   * compliant
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      autoSyncRule: 'AutoSyncRule',
      errorCode: 'ErrorCode',
      errorParams: 'ErrorParams',
      primaryInfrastructureId: 'PrimaryInfrastructureId',
      primarySecurityGroupDetail: 'PrimarySecurityGroupDetail',
      primarySecurityGroupId: 'PrimarySecurityGroupId',
      primarySecurityGroupName: 'PrimarySecurityGroupName',
      secondaryInfrastructureId: 'SecondaryInfrastructureId',
      secondarySecurityGroupDetail: 'SecondarySecurityGroupDetail',
      secondarySecurityGroupId: 'SecondarySecurityGroupId',
      secondarySecurityGroupName: 'SecondarySecurityGroupName',
      securityGroupMappingId: 'SecurityGroupMappingId',
      sitePairId: 'SitePairId',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoSyncRule: 'boolean',
      errorCode: 'string',
      errorParams: 'string',
      primaryInfrastructureId: 'string',
      primarySecurityGroupDetail: 'string',
      primarySecurityGroupId: 'string',
      primarySecurityGroupName: 'string',
      secondaryInfrastructureId: 'string',
      secondarySecurityGroupDetail: 'string',
      secondarySecurityGroupId: 'string',
      secondarySecurityGroupName: 'string',
      securityGroupMappingId: 'string',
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

export class DescribeSitePairSecurityGroupMappingsResponseBodySecurityGroupMappings extends $dara.Model {
  /**
   * @remarks
   * The list of security group mappings.
   */
  securityGroupMapping?: DescribeSitePairSecurityGroupMappingsResponseBodySecurityGroupMappingsSecurityGroupMapping[];
  static names(): { [key: string]: string } {
    return {
      securityGroupMapping: 'SecurityGroupMapping',
    };
  }

  static types(): { [key: string]: any } {
    return {
      securityGroupMapping: { 'type': 'array', 'itemType': DescribeSitePairSecurityGroupMappingsResponseBodySecurityGroupMappingsSecurityGroupMapping },
    };
  }

  validate() {
    if(Array.isArray(this.securityGroupMapping)) {
      $dara.Model.validateArray(this.securityGroupMapping);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSitePairSecurityGroupMappingsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The return code. The value is 200 if the call is successful, or a numeric string corresponding to the error code if the call fails.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The return message. The value is successful if the call is successful, or the error description if the call fails.
   * 
   * @example
   * successful
   */
  message?: string;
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
   * The security group mappings.
   */
  securityGroupMappings?: DescribeSitePairSecurityGroupMappingsResponseBodySecurityGroupMappings;
  /**
   * @remarks
   * Indicates whether the call was successful. If the value is false, the gateway maps the Code and Message to an API error.
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      message: 'Message',
      requestId: 'RequestId',
      securityGroupMappings: 'SecurityGroupMappings',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
      requestId: 'string',
      securityGroupMappings: DescribeSitePairSecurityGroupMappingsResponseBodySecurityGroupMappings,
      success: 'boolean',
    };
  }

  validate() {
    if(this.securityGroupMappings && typeof (this.securityGroupMappings as any).validate === 'function') {
      (this.securityGroupMappings as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

