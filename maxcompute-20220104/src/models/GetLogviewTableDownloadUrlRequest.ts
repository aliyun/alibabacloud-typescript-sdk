// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetLogviewTableDownloadUrlRequest extends $dara.Model {
  /**
   * @remarks
   * The JSON string of extended parameters. Both keys and values are strings. You can use the version key to specify the version of the LogView table data.
   * 
   * @example
   * {"version":"detail"}
   */
  extendParams?: string;
  /**
   * @remarks
   * Specifies whether to generate a VPC download URL. A value of true indicates that a VPC endpoint is used. Default value: false.
   * 
   * @example
   * false
   */
  useVpcEndpoint?: boolean;
  static names(): { [key: string]: string } {
    return {
      extendParams: 'extendParams',
      useVpcEndpoint: 'useVpcEndpoint',
    };
  }

  static types(): { [key: string]: any } {
    return {
      extendParams: 'string',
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

