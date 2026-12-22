// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribePdnsAppKeysResponseBodyAppKeysBindEdgeDnsClusters extends $dara.Model {
  /**
   * @remarks
   * The ID of the edge DNS cluster.
   * 
   * @example
   * cluster1
   */
  clusterId?: string;
  /**
   * @remarks
   * The name of the edge DNS cluster.
   * 
   * @example
   * dns-cluster-example
   */
  clusterName?: string;
  /**
   * @remarks
   * The ID of the user to which the edge DNS cluster belongs.
   * 
   * @example
   * 1
   */
  clusterUserId?: string;
  static names(): { [key: string]: string } {
    return {
      clusterId: 'ClusterId',
      clusterName: 'ClusterName',
      clusterUserId: 'ClusterUserId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterId: 'string',
      clusterName: 'string',
      clusterUserId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribePdnsAppKeysResponseBodyAppKeys extends $dara.Model {
  /**
   * @remarks
   * The ID of the Public DNS AppKey.
   * 
   * @example
   * 123456_789012
   */
  appKeyId?: string;
  /**
   * @remarks
   * The list of edge DNS clusters bound to the AppKey.
   */
  bindEdgeDnsClusters?: DescribePdnsAppKeysResponseBodyAppKeysBindEdgeDnsClusters[];
  /**
   * @remarks
   * The time when the AppKey was created. The time is displayed in UTC+8 in the yyyy-MM-dd HH:mm:ss format.
   * 
   * @example
   * 2024-06-14 08:00:00
   */
  createDate?: string;
  /**
   * @remarks
   * The time when the AppKey was created, represented as a timestamp in milliseconds.
   * 
   * @example
   * 1527690629357
   */
  createTimestamp?: number;
  /**
   * @remarks
   * The remark entered when the AppKey was created or modified.
   * 
   * @example
   * Test remark
   */
  remark?: string;
  /**
   * @remarks
   * The status of the AppKey. Valid values: OPENED: enabled. CLOSED: disabled.
   * 
   * @example
   * OPENED
   */
  state?: string;
  static names(): { [key: string]: string } {
    return {
      appKeyId: 'AppKeyId',
      bindEdgeDnsClusters: 'BindEdgeDnsClusters',
      createDate: 'CreateDate',
      createTimestamp: 'CreateTimestamp',
      remark: 'Remark',
      state: 'State',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appKeyId: 'string',
      bindEdgeDnsClusters: { 'type': 'array', 'itemType': DescribePdnsAppKeysResponseBodyAppKeysBindEdgeDnsClusters },
      createDate: 'string',
      createTimestamp: 'number',
      remark: 'string',
      state: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.bindEdgeDnsClusters)) {
      $dara.Model.validateArray(this.bindEdgeDnsClusters);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribePdnsAppKeysResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of Public DNS AppKeys.
   */
  appKeys?: DescribePdnsAppKeysResponseBodyAppKeys[];
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 536E9CAD-DB30-4647-AC87-AA5CC38C5382
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      appKeys: 'AppKeys',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appKeys: { 'type': 'array', 'itemType': DescribePdnsAppKeysResponseBodyAppKeys },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.appKeys)) {
      $dara.Model.validateArray(this.appKeys);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

