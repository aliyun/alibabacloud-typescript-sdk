// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UploadedHoneyPotFileRequest extends $dara.Model {
  /**
   * @remarks
   * The FileKey used to upload the file.
   * > Format: HONEYPOT_FILE/{timestamp}_{custom file name}
   * 
   * You must obtain this value from GetHoneyPotUploadPolicyInfo by using the returned Data.Key. Do not construct this value based on the format. Obtain the upload policy first, use the policy to upload the file, and then call this operation to register the upload result.
   * 
   * This parameter is required.
   * 
   * @example
   * HONEYPOT_FILE/1601097845544644_********
   */
  fileKey?: string;
  /**
   * @remarks
   * The name of the uploaded file.
   * 
   * This parameter is required.
   * 
   * @example
   * trojan.zip
   */
  fileName?: string;
  /**
   * @remarks
   * The type of the file.
   * 
   * This parameter is required.
   * 
   * @example
   * application/zip
   */
  fileType?: string;
  /**
   * @remarks
   * The name of the honeypot image.
   * 
   * To obtain a valid value, call ListAvailableHoneypot and use the HoneypotImageName field in the response.
   * 
   * This parameter is required.
   * 
   * @example
   * ruoyi
   */
  honeypotImageName?: string;
  /**
   * @remarks
   * The language type for sending requests and receiving messages. Default value: **zh**. Valid values:
   * 
   * - **zh**: Chinese
   * - **en**: English
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The ID of the honeypot management node.
   * > Call the [ListHoneypotNode](~~ListHoneypotNode~~) operation to obtain this value.
   * Note: This parameter is actually required. If you do not specify this parameter, the API returns InvalidParam(400). Call ListHoneypotNode to obtain a valid NodeId.
   * 
   * @example
   * cc427e14-f257-4670-9d2b-d83bbbe*****
   */
  nodeId?: string;
  /**
   * @remarks
   * The ID of the member account in the resource directory (Alibaba Cloud account).
   * > You can call the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The template prompt for the uploaded file.
   * 
   * This parameter is required.
   * 
   * @example
   * {\"help\":\".zip\",\"label\":\"file\",\"type\":\"file\",\"key\":\"ftpfiles.zip\"}
   */
  templateExtra?: string;
  static names(): { [key: string]: string } {
    return {
      fileKey: 'FileKey',
      fileName: 'FileName',
      fileType: 'FileType',
      honeypotImageName: 'HoneypotImageName',
      lang: 'Lang',
      nodeId: 'NodeId',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      templateExtra: 'TemplateExtra',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fileKey: 'string',
      fileName: 'string',
      fileType: 'string',
      honeypotImageName: 'string',
      lang: 'string',
      nodeId: 'string',
      resourceDirectoryAccountId: 'number',
      templateExtra: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

