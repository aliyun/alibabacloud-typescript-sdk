// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryRCSAssetDetailResponseBodyDataAuditStatusListAuditFailInfo extends $dara.Model {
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

export class QueryRCSAssetDetailResponseBodyDataAuditStatusList extends $dara.Model {
  /**
   * @remarks
   * The review failure information. This parameter has a value only when auditStatus is 2.
   */
  auditFailInfo?: QueryRCSAssetDetailResponseBodyDataAuditStatusListAuditFailInfo;
  /**
   * @remarks
   * The aggregated review status. Valid values:
   * 
   * - **0**: Under review.
   * - **1**: Approved.
   * - **2**: Rejected.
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
      auditFailInfo: QueryRCSAssetDetailResponseBodyDataAuditStatusListAuditFailInfo,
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

export class QueryRCSAssetDetailResponseBodyData extends $dara.Model {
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
   * - **1**: Image.
   * - **2**: Audio.
   * - **3**: Video.
   * 
   * @example
   * 1
   */
  assetFileType?: number;
  /**
   * @remarks
   * The downloadable OSS URL of the asset file, which includes a signature and an expiration time.
   * 
   * @example
   * https://oss.example.com/asset.jpg
   */
  assetFileUrl?: string;
  /**
   * @remarks
   * The list of review statuses aggregated by carrier and product type.
   */
  auditStatusList?: QueryRCSAssetDetailResponseBodyDataAuditStatusList[];
  /**
   * @remarks
   * The expiration status. Valid values:
   * 
   * - **0**: Not expired.
   * - **1**: Expired.
   * 
   * @example
   * 0
   */
  expireStatus?: number;
  /**
   * @remarks
   * The downloadable OSS URL of the thumbnail file, which includes a signature and an expiration time.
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
      thumbnailFileUrl: 'ThumbnailFileUrl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetCode: 'string',
      assetFileSize: 'number',
      assetFileType: 'number',
      assetFileUrl: 'string',
      auditStatusList: { 'type': 'array', 'itemType': QueryRCSAssetDetailResponseBodyDataAuditStatusList },
      expireStatus: 'number',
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

export class QueryRCSAssetDetailResponseBody extends $dara.Model {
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
   * The returned data.
   */
  data?: QueryRCSAssetDetailResponseBodyData;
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
      data: QueryRCSAssetDetailResponseBodyData,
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

