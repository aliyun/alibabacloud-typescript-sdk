// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateDashboardSourceUploadRequest extends $dara.Model {
  /**
   * @remarks
   * The type of the Object Storage Service (OSS) upload endpoint. Valid values:
   * - PUBLIC: the public endpoint. This is the default value.
   * - VPC: the VPC endpoint on the Alibaba Cloud internal network.
   * 
   * @example
   * PUBLIC
   */
  endpoint?: string;
  /**
   * @remarks
   * The purpose of the uploaded file. Valid values:
   * - SOURCE: the authoring source JSON file. This is the default value. The maximum size is 2 MiB. The file name is source.json and the media type is application/json.
   * - THUMBNAIL: the WebP thumbnail of the dashboard. The maximum size is 512 KiB. The file name is thumbnail.webp and the media type is image/webp.
   * 
   * @example
   * SOURCE
   */
  purpose?: string;
  /**
   * @remarks
   * The exact size in bytes of the envelope JSON file to be uploaded. Valid values: 1 to 2097152 (2 MiB). The actual size of the uploaded file must strictly match this value.
   * 
   * This parameter is required.
   * 
   * @example
   * 2048
   */
  sizeBytes?: number;
  static names(): { [key: string]: string } {
    return {
      endpoint: 'Endpoint',
      purpose: 'Purpose',
      sizeBytes: 'SizeBytes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endpoint: 'string',
      purpose: 'string',
      sizeBytes: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

