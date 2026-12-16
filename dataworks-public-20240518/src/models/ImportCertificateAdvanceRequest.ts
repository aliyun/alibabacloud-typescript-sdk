// This file is auto-generated, don't edit it
import { Readable } from 'stream';
import * as $dara from '@darabonba/typescript';


export class ImportCertificateAdvanceRequest extends $dara.Model {
  /**
   * @remarks
   * The OSS object URL in the HTTP request. When you use the SDK for Java to import a local certificate, pass the file stream to `ImportCertificateAdvanceRequest.setCertificateFileObject` and then call `importCertificateAdvance`. The SDK applies for an upload location, uploads the certificate to the OSS location specified by the platform, and automatically populates `CertificateFile`. You do not need to prepare a bucket or a public URL. The following example value shows only the format of the object URL after the upload.
   * 
   * This parameter is required.
   * 
   * @example
   * https://example-upload-bucket.oss-cn-shanghai.aliyuncs.com/certificate_01
   */
  certificateFileObject?: Readable;
  /**
   * @remarks
   * The description.
   * 
   * @example
   * This is a file
   */
  description?: string;
  /**
   * @remarks
   * The name of the certificate file. The name must be unique within a project.
   * 
   * This parameter is required.
   * 
   * @example
   * ca1.crt
   */
  name?: string;
  /**
   * @remarks
   * The ID of the project to which the certificate file belongs.
   * 
   * This parameter is required.
   * 
   * @example
   * 106560
   */
  projectId?: number;
  static names(): { [key: string]: string } {
    return {
      certificateFileObject: 'CertificateFile',
      description: 'Description',
      name: 'Name',
      projectId: 'ProjectId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      certificateFileObject: 'Readable',
      description: 'string',
      name: 'string',
      projectId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

