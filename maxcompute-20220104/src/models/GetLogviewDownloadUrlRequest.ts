// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetLogviewDownloadUrlRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to use the OSS VPC endpoint to generate the download link. Valid values:
   * - false: The default OSS endpoint is used.
   * - true: The OSS VPC endpoint configured on the server is used. The download client must have network access to this endpoint.
   * Default value: false. If this parameter is set to true and the server does not have an OSS VPC endpoint configured, link generation fails and does not automatically fall back.
   */
  useVpcEndpoint?: boolean;
  static names(): { [key: string]: string } {
    return {
      useVpcEndpoint: 'useVpcEndpoint',
    };
  }

  static types(): { [key: string]: any } {
    return {
      useVpcEndpoint: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

