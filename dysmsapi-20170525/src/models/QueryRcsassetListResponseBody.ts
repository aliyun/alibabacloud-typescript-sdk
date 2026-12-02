// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryRCSAssetListResponseBodyDataListAuditStatusListAuditFailInfo extends $dara.Model {
  /**
   * @remarks
   * The review failure reason for the asset file.
   * 
   * @example
   * Image resolution is too low
   */
  assetFileAuditFailReason?: string;
  /**
   * @remarks
   * The review failure reason for the thumbnail file.
   * 
   * @example
   * Thumbnail format is not supported
   */
  thumbnailFileAuditFailReason?: string;
  static names(): { [key: string]: string } {
    return {
      assetFileAuditFailReason: 'AssetFileAuditFailReason',
      thumbnailFileAuditFailReason: 'ThumbnailFileAuditFailReason',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetFileAuditFailReason: 'string',
      thumbnailFileAuditFailReason: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryRCSAssetListResponseBodyDataListAuditStatusList extends $dara.Model {
  /**
   * @remarks
   * The review failure information. This parameter has a value only when auditStatus is 2.
   */
  auditFailInfo?: QueryRCSAssetListResponseBodyDataListAuditStatusListAuditFailInfo;
  /**
   * @remarks
   * The aggregated review status. Valid values:
   * 
   * - **0**: under review.
   * - **1**: approved.
   * - **2**: rejected.
   * 
   * @example
   * 1
   */
  auditStatus?: number;
  /**
   * @remarks
   * The product type. Valid values:
   * 
   * - **10**: 5G notification.
   * - **11**: 5G marketing.
   * 
   * @example
   * 10
   */
  bizProductType?: number;
  /**
   * @remarks
   * The carrier. Valid values:
   * 
   * - **1**: China Mobile.
   * - **2**: China Unicom.
   * - **3**: China Telecom.
   * 
   * @example
   * 1
   */
  carrier?: number;
  static names(): { [key: string]: string } {
    return {
      auditFailInfo: 'AuditFailInfo',
      auditStatus: 'AuditStatus',
      bizProductType: 'BizProductType',
      carrier: 'Carrier',
    };
  }

  static types(): { [key: string]: any } {
    return {
      auditFailInfo: QueryRCSAssetListResponseBodyDataListAuditStatusListAuditFailInfo,
      auditStatus: 'number',
      bizProductType: 'number',
      carrier: 'number',
    };
  }

  validate() {
    if(this.auditFailInfo && typeof (this.auditFailInfo as any).validate === 'function') {
      (this.auditFailInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryRCSAssetListResponseBodyDataList extends $dara.Model {
  /**
   * @remarks
   * The asset code.
   * 
   * @example
   * ASSET_1721932656000a1b2c3
   */
  assetCode?: string;
  /**
   * @remarks
   * The asset file size, in kB.
   * 
   * @example
   * 1024
   */
  assetFileSize?: number;
  /**
   * @remarks
   * The asset file type. Valid values:
   * 
   * - **1**: image.
   * - **2**: audio.
   * - **3**: video.
   * 
   * @example
   * 1
   */
  assetFileType?: number;
  /**
   * @remarks
   * The downloadable OSS URL of the asset file, which contains a signature and an expiration time.
   * 
   * @example
   * https://oss.example.com/asset.jpg
   */
  assetFileUrl?: string;
  /**
   * @remarks
   * The list of review statuses aggregated by carrier and product type.
   */
  auditStatusList?: QueryRCSAssetListResponseBodyDataListAuditStatusList[];
  /**
   * @remarks
   * The expiration status. Valid values:
   * 
   * - **0**: not expired.
   * - **1**: expired.
   * 
   * @example
   * 0
   */
  expireStatus?: number;
  /**
   * @remarks
   * The number of days since the asset was last used.
   * 
   * @example
   * 30
   */
  lastUsedDays?: string;
  /**
   * @remarks
   * The signature name.
   * 
   * @example
   * Chinese_Signature
   */
  signName?: string;
  /**
   * @remarks
   * The downloadable OSS URL of the thumbnail file, which contains a signature and an expiration time.
   * 
   * @example
   * https://oss.example.com/thumb.jpg
   */
  thumbnailFileUrl?: string;
  static names(): { [key: string]: string } {
    return {
      assetCode: 'AssetCode',
      assetFileSize: 'AssetFileSize',
      assetFileType: 'AssetFileType',
      assetFileUrl: 'AssetFileUrl',
      auditStatusList: 'AuditStatusList',
      expireStatus: 'ExpireStatus',
      lastUsedDays: 'LastUsedDays',
      signName: 'SignName',
      thumbnailFileUrl: 'ThumbnailFileUrl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetCode: 'string',
      assetFileSize: 'number',
      assetFileType: 'number',
      assetFileUrl: 'string',
      auditStatusList: { 'type': 'array', 'itemType': QueryRCSAssetListResponseBodyDataListAuditStatusList },
      expireStatus: 'number',
      lastUsedDays: 'string',
      signName: 'string',
      thumbnailFileUrl: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.auditStatusList)) {
      $dara.Model.validateArray(this.auditStatusList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryRCSAssetListResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of assets.
   */
  list?: QueryRCSAssetListResponseBodyDataList[];
  /**
   * @remarks
   * The current page number.
   * 
   * @example
   * 1
   */
  pageNo?: number;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of assets.
   * 
   * @example
   * 100
   */
  total?: number;
  static names(): { [key: string]: string } {
    return {
      list: 'List',
      pageNo: 'PageNo',
      pageSize: 'PageSize',
      total: 'Total',
    };
  }

  static types(): { [key: string]: any } {
    return {
      list: { 'type': 'array', 'itemType': QueryRCSAssetListResponseBodyDataList },
      pageNo: 'number',
      pageSize: 'number',
      total: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.list)) {
      $dara.Model.validateArray(this.list);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryRCSAssetListResponseBody extends $dara.Model {
  /**
   * @remarks
   * The detailed information returned when access is denied.
   * 
   * @example
   * None
   */
  accessDeniedDetail?: string;
  /**
   * @remarks
   * The request status code. OK indicates that the request was successful.
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The paginated response data.
   */
  data?: QueryRCSAssetListResponseBodyData;
  /**
   * @remarks
   * The description of the status code.
   * 
   * @example
   * OK
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * A90E4451-FED7-49D2-87C8-00700A8C4D0D
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the call was successful.
   * 
   * - **true**: The call was successful.
   * - **false**: The call failed.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      accessDeniedDetail: 'AccessDeniedDetail',
      code: 'Code',
      data: 'Data',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessDeniedDetail: 'string',
      code: 'string',
      data: QueryRCSAssetListResponseBodyData,
      message: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

