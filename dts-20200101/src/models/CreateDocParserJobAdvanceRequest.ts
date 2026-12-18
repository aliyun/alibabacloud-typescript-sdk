// This file is auto-generated, don't edit it
import { Readable } from 'stream';
import * as $dara from '@darabonba/typescript';


export class CreateDocParserJobAdvanceRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the document to be parsed.
   * 
   * > The name must include the file name extension. Only the .pdf extension is supported.
   * 
   * @example
   * 2.pdf
   */
  fileName?: string;
  /**
   * @remarks
   * The OSS URL of the document to be parsed.
   * 
   * > This parameter is automatically populated when you use an SDK to call the operation.
   * 
   * @example
   * https://oss-cn-hangzhou.aliyuncs.com/storage/pdf/40184458-fbb0-44cf-a391-350628ceccdd17375122****
   */
  fileUrlObject?: Readable;
  /**
   * @remarks
   * The instance ID of DTS RagFlow.
   * 
   * @example
   * dts-example-rag
   */
  ragInstanceId?: string;
  /**
   * @remarks
   * The ID of the region where the document parsing task resides. For more information, see [Supported regions](https://help.aliyun.com/document_detail/141033.html).
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The ID of the resource group.
   * 
   * @example
   * rg-acfmzawhxxc****
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The format of the output result after the parsing task is completed. Valid values:
   * 
   * - **zip**: ZIP archive.
   * - **content**: Plain text.
   * 
   * @example
   * zip
   */
  resultType?: string;
  static names(): { [key: string]: string } {
    return {
      fileName: 'FileName',
      fileUrlObject: 'FileUrl',
      ragInstanceId: 'RagInstanceId',
      regionId: 'RegionId',
      resourceGroupId: 'ResourceGroupId',
      resultType: 'ResultType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fileName: 'string',
      fileUrlObject: 'Readable',
      ragInstanceId: 'string',
      regionId: 'string',
      resourceGroupId: 'string',
      resultType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

