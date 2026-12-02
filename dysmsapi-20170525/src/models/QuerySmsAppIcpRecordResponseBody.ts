// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QuerySmsAppIcpRecordResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The approval date in the YYYY-MM-DD format.
   * 
   * @example
   * 2020-01-01
   */
  appApprovalDate?: string;
  /**
   * @remarks
   * The ICP filing number or license number.
   * 
   * @example
   * 123
   */
  appIcpLicenseNumber?: string;
  /**
   * @remarks
   * The app ICP filing material ID.
   * 
   * @example
   * 51
   */
  appIcpRecordId?: number;
  /**
   * @remarks
   * The file key of the app ICP filing screenshot returned by OSS.
   * 
   * @example
   * 10000025*****02/ac181696-****-49c6-90dc-50689267aa00_mhsjd8b8_17*****662348.jpeg
   */
  appIcpRecordPic?: string;
  /**
   * @remarks
   * The URL of the app ICP filing screenshot.
   * 
   * @example
   * https://alicom-fc-media.oss-cn-zhangjiakou.aliyuncs.com/100000****50802/afde****-496d-46e4-899d-b43758****8_mhk9oz0p_176224****542.png?Expires=1762****6&OSSAccessKeyId=bypFN****73PsLI&Signature=BygI9X****h7%2FXmFIo****FB2c%3D
   */
  appIcpRecordPicUrl?: string;
  /**
   * @remarks
   * The name of the organizer.
   * 
   * @example
   * Alibaba Cloud
   */
  appPrincipalUnitName?: string;
  /**
   * @remarks
   * The OSS key of the app runtime screenshot.
   * 
   * @example
   * Sample value
   */
  appRuntimePic?: string;
  /**
   * @remarks
   * The URL of the app runtime screenshot.
   * 
   * @example
   * Sample value
   */
  appRuntimePicUrl?: string;
  /**
   * @remarks
   * The app service name.
   * 
   * @example
   * Test
   */
  appServiceName?: string;
  /**
   * @remarks
   * The OSS key of the app store download screenshot.
   * 
   * @example
   * Sample value
   */
  appStoreDownloadPic?: string;
  /**
   * @remarks
   * The URL of the app store download screenshot.
   * 
   * @example
   * Sample value
   */
  appStoreDownloadPicUrl?: string;
  /**
   * @remarks
   * The link to the app in the app store.
   * 
   * @example
   * https://apps.apple.com/cn/app/%E9%98%BF%E9%87%8C%E4%BA%91/id981011420
   */
  domain?: string;
  static names(): { [key: string]: string } {
    return {
      appApprovalDate: 'AppApprovalDate',
      appIcpLicenseNumber: 'AppIcpLicenseNumber',
      appIcpRecordId: 'AppIcpRecordId',
      appIcpRecordPic: 'AppIcpRecordPic',
      appIcpRecordPicUrl: 'AppIcpRecordPicUrl',
      appPrincipalUnitName: 'AppPrincipalUnitName',
      appRuntimePic: 'AppRuntimePic',
      appRuntimePicUrl: 'AppRuntimePicUrl',
      appServiceName: 'AppServiceName',
      appStoreDownloadPic: 'AppStoreDownloadPic',
      appStoreDownloadPicUrl: 'AppStoreDownloadPicUrl',
      domain: 'Domain',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appApprovalDate: 'string',
      appIcpLicenseNumber: 'string',
      appIcpRecordId: 'number',
      appIcpRecordPic: 'string',
      appIcpRecordPicUrl: 'string',
      appPrincipalUnitName: 'string',
      appRuntimePic: 'string',
      appRuntimePicUrl: 'string',
      appServiceName: 'string',
      appStoreDownloadPic: 'string',
      appStoreDownloadPicUrl: 'string',
      domain: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QuerySmsAppIcpRecordResponseBody extends $dara.Model {
  /**
   * @remarks
   * The details of the access denial.
   * 
   * @example
   * None
   */
  accessDeniedDetail?: string;
  /**
   * @remarks
   * The request status code.
   * 
   * - A value of OK indicates that the request is successful.
   * - For other error codes, see [Error codes](https://help.aliyun.com/document_detail/101346.htm).
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The list of app ICP filing entity details.
   */
  data?: QuerySmsAppIcpRecordResponseBodyData[];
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
   * C9955E63-8BFF-101D-80A1-E6998DFEFF1A
   */
  requestId?: string;
  /**
   * @remarks
   * Specifies whether the operation is successful. Valid values:
   * 
   * - **true**: The operation is successful.
   * 
   * - **false**: The operation fails.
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
      data: { 'type': 'array', 'itemType': QuerySmsAppIcpRecordResponseBodyData },
      message: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

