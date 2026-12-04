// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateWhiteListRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the image registry. You can call the [PageImageRegistry](~~PageImageRegistry~~) operation to retrieve the value of this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 19882
   */
  registryId?: number;
  /**
   * @remarks
   * The whitelist. If you specify multiple IP addresses to be added to the whitelist, separate them with semicolons (;). You can specify up to 20 IP addresses. Each entry supports a single IPv4 address or a CIDR block. Only the /8, /16, and /24 subnet masks are supported. If you use commas (,) as separators, the validation fails and an IllegalParameter error (HTTP 400, error code -101) is returned.
   * 
   * This parameter is required.
   * 
   * @example
   * 192.168.XXX.XXX;192.180.XXX.XXX
   */
  whiteList?: string;
  static names(): { [key: string]: string } {
    return {
      registryId: 'RegistryId',
      whiteList: 'WhiteList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      registryId: 'number',
      whiteList: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

