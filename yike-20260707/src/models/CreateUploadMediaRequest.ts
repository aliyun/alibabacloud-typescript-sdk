// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateUploadMediaRequest extends $dara.Model {
  /**
   * @remarks
   * The **business configuration JSON**, which includes ProductionId and FolderId.
   * 
   * @example
   * {"ProductionId": "pd_***", "FolderId": "fd_***"}
   */
  bizConfig?: string;
  /**
   * @remarks
   * The upload credential type. Valid values:
   * - STS_TOKEN: Default value. Used for direct upload by using the OSS SDK.
   * - POST_POLICY: Used for form-based upload.
   * - PRESIGNED_URL: Used for pre-signed PUT upload.
   * - UPLOAD_TICKET: Ticket mode. The actual credential is issued only when the ticket is exchanged.
   * 
   * @example
   * STS_TOKEN
   */
  credentialType?: string;
  /**
   * @remarks
   * The entity ID. Default value: AiSaasMediaAsset. You can ignore this parameter for general calls.
   * 
   * @example
   * AiSaasMediaAsset
   */
  entityId?: string;
  /**
   * @remarks
   * The file information, formatted as a JSON string. This parameter is required when creating a new media asset. The Type field is required and valid values are video, audio, and image. Optional fields include Name (file name), Ext (file name extension without the dot), and Size (file size in bytes). This parameter can be omitted when overwriting an existing media asset (Overwrite=true). If omitted, the original media asset type and source file name extension are used.
   * 
   * @example
   * {"Type":"video","Name":"demo.mp4","Ext":"mp4","Size":10485760}
   */
  fileInfo?: string;
  /**
   * @remarks
   * The ID of the existing media asset. This parameter is required when Overwrite is set to true for overwriting an existing media asset. When CredentialType is set to UPLOAD_TICKET, this parameter indicates a ticket exchange. Do not specify this parameter in other credential modes.
   * 
   * @example
   * b7e94fc0e*****6e7c5486601
   */
  mediaId?: string;
  /**
   * @remarks
   * The media metadata, formatted as a JSON string. This parameter is required when creating a new media asset. It can include the following fields: Title (title, defaults to FileInfo.Name if not specified), Description, CateId (category ID), Tags (comma-separated), BusinessType (falls back to general for invalid values), CoverURL, DynamicMetaData (JSON string, such as ProductionId), ReferenceId (external reference ID), and RegisterConfig (object containing SearchLibName to specify the search library). This parameter can be omitted when overwriting an existing media asset.
   * 
   * @example
   * {"Title":"demo","Description":"test","Tags":"test,demo","BusinessType":"general","DynamicMetaData":"{\"ProductionId\":\"pd_123456\"}"}
   */
  mediaMetaData?: string;
  /**
   * @remarks
   * Specifies whether to overwrite the existing media asset. Default value: false. If this parameter is set to true, MediaId is required. The original media asset is reset by clearing old files, snapshots, and analysis artifacts, and its status is set to uploading. Then, credentials are reissued as if it were the first upload.
   * 
   * @example
   * true
   */
  overwrite?: boolean;
  /**
   * @remarks
   * The project ID. This parameter has the highest priority and is written to dynamicMetaData.ProductionId, overwriting the value with the same name in DynamicMetaData. It is automatically paired with the default folder fd__default. Only the default entity is supported. If a non-default entity is specified, an InvalidParameter error is returned. If this parameter is not specified, the system falls back to retrieving ProductionId from the existing data.
   * 
   * @example
   * pd_123456
   */
  projectId?: string;
  /**
   * @remarks
   * The specified storage location in the bucket.endpoint format. If this parameter is not specified, the default bucket selection policy is used.
   * 
   * @example
   * yike-shared-ap-southeast-1-1.oss-ap-southeast-1.aliyuncs.com
   */
  storageLocation?: string;
  /**
   * @remarks
   * The custom user data, formatted as a JSON string.
   * 
   * @example
   * {"bizId":"order-123"}
   */
  userData?: string;
  static names(): { [key: string]: string } {
    return {
      bizConfig: 'BizConfig',
      credentialType: 'CredentialType',
      entityId: 'EntityId',
      fileInfo: 'FileInfo',
      mediaId: 'MediaId',
      mediaMetaData: 'MediaMetaData',
      overwrite: 'Overwrite',
      projectId: 'ProjectId',
      storageLocation: 'StorageLocation',
      userData: 'UserData',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizConfig: 'string',
      credentialType: 'string',
      entityId: 'string',
      fileInfo: 'string',
      mediaId: 'string',
      mediaMetaData: 'string',
      overwrite: 'boolean',
      projectId: 'string',
      storageLocation: 'string',
      userData: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

