// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateCacheReserveRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the cache reserve instance. The value is the instance identity returned after you purchase the cache reserve feature.
   * 
   * > You must specify this parameter when Enable is set to on. If this parameter is not specified, the operation returns the InvalidParameter.Configs fault, which indicates a configuration parameter fault.
   * 
   * @example
   * cr_hk_123456789
   */
  cacheReserveInstanceId?: string;
  /**
   * @remarks
   * Specifies whether to enable the feature. Valid values:
   * 
   * - **on**: Enables the feature.
   * - **off**: shutdown.
   * 
   * > You must explicitly specify the Enable parameter when you invoke this operation. If this parameter is not specified, the operation returns the InvalidParameter.Configs fault, which indicates a configuration parameter fault. shutdown (off) also requires the site plan to support the cache reserve feature. If the plan does not support this feature, the operation returns the FunctionQuotaCheckFailed fault, which indicates that the current plan does not support the restricted function.
   * 
   * @example
   * on
   */
  enable?: string;
  /**
   * @remarks
   * The ID of the site. You can call the [ListSites](https://help.aliyun.com/document_detail/2850189.html) operation to obtain the site ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 123456****
   */
  siteId?: number;
  static names(): { [key: string]: string } {
    return {
      cacheReserveInstanceId: 'CacheReserveInstanceId',
      enable: 'Enable',
      siteId: 'SiteId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cacheReserveInstanceId: 'string',
      enable: 'string',
      siteId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

