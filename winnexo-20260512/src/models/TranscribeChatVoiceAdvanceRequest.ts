// This file is auto-generated, don't edit it
import { Readable } from 'stream';
import * as $dara from '@darabonba/typescript';


export class TranscribeChatVoiceAdvanceRequest extends $dara.Model {
  /**
   * @remarks
   * The platform application token issued by the console. If this parameter is passed, the operation is executed as the user specified by opsUserId or opsUserCode.
   * 
   * @example
   * wn_app_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   */
  appToken?: string;
  /**
   * @remarks
   * The content type of the file. Valid values:
   * - **image**: image
   * - **document**: general document
   * - **alidoc**: AliDocs
   * - **text**: text
   * - **video**: video
   * - **audio**: audio
   * - **archive**: archive
   * - **app**: application
   * - **link**: shortcut
   * - **other**: other
   * 
   * @example
   * audio/mpeg
   */
  contentType?: string;
  /**
   * @remarks
   * The standard Base64-encoded audio content, excluding the data URI prefix. This parameter and FileUrl are mutually exclusive.
   * 
   * @example
   * UklGRg==
   */
  fileContentBase64?: string;
  /**
   * @remarks
   * The full path and name of the file.
   * 
   * This parameter is required.
   * 
   * @example
   * meeting.mp3
   */
  fileName?: string;
  /**
   * @remarks
   * The publicly accessible URL of the attachment.
   * 
   * @example
   * http://winnexo-file-transfer.oss-cn-hangzhou.aliyuncs.com/openapi/2026-09-08/9f8c2a1b
   */
  fileUrlObject?: Readable;
  /**
   * @remarks
   * The proxy user code, which is unique within the tenant. This parameter is used only when the application credential is configured as source_uid.
   * 
   * @example
   * alice
   */
  opsUserCode?: string;
  /**
   * @remarks
   * The proxy user ID, which is the WINNEXO platform user ID. This parameter is used only when the application credential is configured as winnexo_uid.
   * 
   * @example
   * 10001
   */
  opsUserId?: string;
  /**
   * @remarks
   * The ID of the effective tenant.
   * 
   * @example
   * 10000
   */
  tenantId?: string;
  static names(): { [key: string]: string } {
    return {
      appToken: 'appToken',
      contentType: 'contentType',
      fileContentBase64: 'fileContentBase64',
      fileName: 'fileName',
      fileUrlObject: 'fileUrl',
      opsUserCode: 'opsUserCode',
      opsUserId: 'opsUserId',
      tenantId: 'tenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appToken: 'string',
      contentType: 'string',
      fileContentBase64: 'string',
      fileName: 'string',
      fileUrlObject: 'Readable',
      opsUserCode: 'string',
      opsUserId: 'string',
      tenantId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

