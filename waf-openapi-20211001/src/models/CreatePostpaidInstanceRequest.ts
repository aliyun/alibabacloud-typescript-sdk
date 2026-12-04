// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreatePostpaidInstanceRequestSaleSpec extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable Log Service.
   * 
   * @example
   * true
   */
  logService?: boolean;
  /**
   * @remarks
   * The storage capacity of Log Service.
   * 
   * @example
   * 0.5
   */
  logStorage?: number;
  static names(): { [key: string]: string } {
    return {
      logService: 'LogService',
      logStorage: 'LogStorage',
    };
  }

  static types(): { [key: string]: any } {
    return {
      logService: 'boolean',
      logStorage: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreatePostpaidInstanceRequest extends $dara.Model {
  /**
   * @remarks
   * The region where the WAF instance resides. Valid values:
   * 
   * - **cn-hangzhou**: the Chinese mainland.
   * 
   * - **ap-southeast-1**: outside the Chinese mainland.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The ID of the Alibaba Cloud resource group.
   * 
   * @example
   * rg-acfm4gh****wela
   */
  resourceManagerResourceGroupId?: string;
  /**
   * @remarks
   * The sale features of the instance.
   */
  saleSpec?: CreatePostpaidInstanceRequestSaleSpec;
  static names(): { [key: string]: string } {
    return {
      regionId: 'RegionId',
      resourceManagerResourceGroupId: 'ResourceManagerResourceGroupId',
      saleSpec: 'SaleSpec',
    };
  }

  static types(): { [key: string]: any } {
    return {
      regionId: 'string',
      resourceManagerResourceGroupId: 'string',
      saleSpec: CreatePostpaidInstanceRequestSaleSpec,
    };
  }

  validate() {
    if(this.saleSpec && typeof (this.saleSpec as any).validate === 'function') {
      (this.saleSpec as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

