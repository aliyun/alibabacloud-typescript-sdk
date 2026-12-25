// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeExpressSyncSharesResponseBodySharesShare extends $dara.Model {
  expressSyncId?: string;
  expressSyncState?: string;
  gatewayId?: string;
  gatewayName?: string;
  gatewayRegion?: string;
  mnsQueue?: string;
  shareName?: string;
  storageBundleId?: string;
  syncProgress?: number;
  static names(): { [key: string]: string } {
    return {
      expressSyncId: 'ExpressSyncId',
      expressSyncState: 'ExpressSyncState',
      gatewayId: 'GatewayId',
      gatewayName: 'GatewayName',
      gatewayRegion: 'GatewayRegion',
      mnsQueue: 'MnsQueue',
      shareName: 'ShareName',
      storageBundleId: 'StorageBundleId',
      syncProgress: 'SyncProgress',
    };
  }

  static types(): { [key: string]: any } {
    return {
      expressSyncId: 'string',
      expressSyncState: 'string',
      gatewayId: 'string',
      gatewayName: 'string',
      gatewayRegion: 'string',
      mnsQueue: 'string',
      shareName: 'string',
      storageBundleId: 'string',
      syncProgress: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeExpressSyncSharesResponseBodyShares extends $dara.Model {
  share?: DescribeExpressSyncSharesResponseBodySharesShare[];
  static names(): { [key: string]: string } {
    return {
      share: 'Share',
    };
  }

  static types(): { [key: string]: any } {
    return {
      share: { 'type': 'array', 'itemType': DescribeExpressSyncSharesResponseBodySharesShare },
    };
  }

  validate() {
    if(Array.isArray(this.share)) {
      $dara.Model.validateArray(this.share);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeExpressSyncSharesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status code. A status code of 200 indicates that the request was successful.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The description of the request result.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * EA258616-36AD-4609-A0A6-2B17C28CBF88
   */
  requestId?: string;
  shares?: DescribeExpressSyncSharesResponseBodyShares;
  /**
   * @remarks
   * Indicates whether the request was successful.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      message: 'Message',
      requestId: 'RequestId',
      shares: 'Shares',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
      requestId: 'string',
      shares: DescribeExpressSyncSharesResponseBodyShares,
      success: 'boolean',
    };
  }

  validate() {
    if(this.shares && typeof (this.shares as any).validate === 'function') {
      (this.shares as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

