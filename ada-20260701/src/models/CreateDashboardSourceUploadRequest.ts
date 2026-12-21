// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateDashboardSourceUploadRequest extends $dara.Model {
  /**
   * @remarks
   * The Object Storage Service (OSS) upload endpoint type. Valid values: `PUBLIC` (Internet endpoint, default) and `VPC` (Alibaba Cloud internal VPC endpoint).
   * 
   * @example
   * PUBLIC
   */
  endpoint?: string;
  /**
   * @remarks
   * The exact byte size of the envelope JSON file to be uploaded, in bytes. Valid values: 1 to 2097152 (2 MiB). The actual size of the uploaded file must strictly match this value.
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
      sizeBytes: 'SizeBytes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endpoint: 'string',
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

