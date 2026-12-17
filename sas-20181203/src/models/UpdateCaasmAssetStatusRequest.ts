// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateCaasmAssetStatusRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the business system to which the asset belongs. This parameter takes effect only for domain names (Category=0). Maximum length: 256 characters. If you do not specify this parameter, the value is not modified. If you specify an empty string, the value is cleared.
   * 
   * @example
   * E-commerce business system
   */
  businessSystem?: string;
  /**
   * @remarks
   * The asset category. This parameter is required. Valid values:
   * - **0**: domain name.
   * - **1**: IP address.
   * - **2**: certificate.
   * If you specify other values, an invalid parameter error is returned.
   * 
   * This parameter is required.
   * 
   * @example
   * 0
   */
  category?: number;
  /**
   * @remarks
   * The filter condition. The value is a JSON array string in the format of [{"name":"filter key","logicalExp":"AND or OR","value":"filter value"}]. Filter keys include rootDomain, subDomain, relatedIp, ip, port, status, license, createTime, expireTime, and tagIdList. The default value of logicalExp is OR. An empty array **[]** indicates that all matching assets of the current tenant are selected. This parameter is ignored if IdList is specified. Batch status changes filtered by tag (tagIdList) are not supported.
   * 
   * @example
   * []
   */
  criteria?: string;
  /**
   * @remarks
   * The description of the exclusion reason. This parameter takes effect only for domain names (Category=0) and is required when you set the asset to an excluded status such as IGNORED or NOT_OWNED. Maximum length: 256 characters. If you do not specify this parameter, the value is not modified. If you specify an empty string, the value is cleared.
   * 
   * @example
   * Third-party hosted domain name, not owned by the company
   */
  exclusionReason?: string;
  /**
   * @remarks
   * Specifies whether to handle associated assets in a coordinated manner. Default value: false. Domain names are handled along with their associated IP addresses. IP addresses are handled along with their associated domain names. Certificates are handled along with their associated domain names. Coordinated handling is not performed for domain names whose Status is IGNORED or NOT_OWNED. If RelatedIpAssetIdList is explicitly specified, the coordinated handling is performed based on the exact selection.
   */
  handleRelated?: boolean;
  /**
   * @remarks
   * The list of asset record IDs to be processed. A maximum of 100 IDs are supported. If IdList is specified, the Criteria filter condition is ignored. If IdList is not specified, assets are selected based on Criteria. Batch processing automatically skips assets from cloud synchronization sources.
   */
  idList?: number[];
  /**
   * @remarks
   * The language of the asset profile report that is asynchronously generated after the ownership is submitted. Valid values:
   * - **zh**: Chinese.
   * - **en**: English.
   * If you do not specify this parameter, the user\"s preferred language is used.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The name of the department to which the asset belongs. This parameter takes effect only for domain names (Category=0). Maximum length: 256 characters. If you do not specify this parameter, the value is not modified. If you specify an empty string, the value is cleared.
   * 
   * @example
   * Security O&M Department
   */
  ownerDepartment?: string;
  /**
   * @remarks
   * The list of associated IP asset IDs whose ownership needs to be synchronously updated. A maximum of 100 IDs are supported. This parameter is supported only for single domain name operations. You must specify Status and exactly one domain name in IdList. You can only select IP assets that are directly resolved from the domain name. An empty array indicates that no associated assets are synchronously processed. If you do not specify this parameter and HandleRelated is set to true, all recommended IP addresses are synchronously processed.
   */
  relatedIpAssetIdList?: number[];
  /**
   * @remarks
   * The target asset status. Valid values:
   * - **ASSIGNED**: assigned. The Attack Surface Management feature must be enabled. Otherwise, an unsupported operation error is returned.
   * - **UNCONFIRMED**: unconfirmed.
   * - **UNDER_INVESTIGATION**: under investigation.
   * - **IGNORED**: ignored.
   * - **NOT_OWNED**: not owned by the company. This value is supported only for domain names (Category=0).
   * When the status is IGNORED or NOT_OWNED, the ownership of associated IP addresses is not synchronously modified. For domain names, you can leave Status empty to update only the ownership information.
   * 
   * @example
   * ASSIGNED
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      businessSystem: 'BusinessSystem',
      category: 'Category',
      criteria: 'Criteria',
      exclusionReason: 'ExclusionReason',
      handleRelated: 'HandleRelated',
      idList: 'IdList',
      lang: 'Lang',
      ownerDepartment: 'OwnerDepartment',
      relatedIpAssetIdList: 'RelatedIpAssetIdList',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      businessSystem: 'string',
      category: 'number',
      criteria: 'string',
      exclusionReason: 'string',
      handleRelated: 'boolean',
      idList: { 'type': 'array', 'itemType': 'number' },
      lang: 'string',
      ownerDepartment: 'string',
      relatedIpAssetIdList: { 'type': 'array', 'itemType': 'number' },
      status: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.idList)) {
      $dara.Model.validateArray(this.idList);
    }
    if(Array.isArray(this.relatedIpAssetIdList)) {
      $dara.Model.validateArray(this.relatedIpAssetIdList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

