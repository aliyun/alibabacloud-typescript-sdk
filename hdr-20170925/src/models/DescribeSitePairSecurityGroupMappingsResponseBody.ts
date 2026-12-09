// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSitePairSecurityGroupMappingsResponseBodySecurityGroupMappingsSecurityGroupMapping extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to automatically synchronize security group rules. If the value is true, changes to the rules at the primary site are automatically synchronized to the secondary site. Only the synchronization direction from the primary site to the secondary site is supported.
   */
  autoSyncRule?: boolean;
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
   * The ID of the primary site infrastructure. Used for non-cloud disaster recovery.
   * 
   * @example
   * is-000ycsaug4umgcaacgmu
   */
  primaryInfrastructureId?: string;
  /**
   * @remarks
   * The details of the primary site security group.
   * 
   * @example
   * {\"name\":\"abc\"}
   */
  primarySecurityGroupDetail?: string;
  /**
   * @remarks
   * The ID of the primary site security group.
   * 
   * @example
   * sg-bp11lb79hvf513bp9z
   */
  primarySecurityGroupId?: string;
  /**
   * @remarks
   * The name of the primary site security group.
   * 
   * @example
   * sg-A
   */
  primarySecurityGroupName?: string;
  /**
   * @remarks
   * The ID of the secondary site infrastructure. Used for non-cloud disaster recovery.
   * 
   * @example
   * is-0005jzh1nb1tnjhhjnt1
   */
  secondaryInfrastructureId?: string;
  /**
   * @remarks
   * The details of the secondary site security group.
   * 
   * @example
   * {\"name\":\"abc\"}
   */
  secondarySecurityGroupDetail?: string;
  /**
   * @remarks
   * The ID of the secondary site security group.
   * 
   * @example
   * sg-j6ccwmiks6qgcem0ka
   */
  secondarySecurityGroupId?: string;
  /**
   * @remarks
   * The name of the secondary site security group.
   * 
   * @example
   * sg-B
   */
  secondarySecurityGroupName?: string;
  /**
   * @remarks
   * The ID of the security group mapping.
   * 
   * @example
   * nm-000s6m4oayoga6446ago
   */
  securityGroupMappingId?: string;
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
   * The resource mapping type. Valid values: DR: production to disaster recovery, and DRILL: production to drill.
   * 
   * @example
   * DR
   */
  siteScopeType?: string;
  /**
   * @remarks
   * The consistency status of the mapping. Valid values: compliant: consistent, notcompliant: inconsistent, and creating: creating.
   * 
   * @example
   * compliant
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      autoSyncRule: 'AutoSyncRule',
      createTime: 'CreateTime',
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
      siteScopeType: 'SiteScopeType',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoSyncRule: 'boolean',
      createTime: 'string',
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
      siteScopeType: 'string',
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
   * Indicates whether the call was successful. If the value is false, the gateway maps the response to an API error based on the Code and Message.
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

