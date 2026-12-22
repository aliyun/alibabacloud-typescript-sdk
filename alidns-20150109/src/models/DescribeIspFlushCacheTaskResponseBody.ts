// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeIspFlushCacheTaskResponseBodyFlushCacheResultsDnsNodesAnswers extends $dara.Model {
  /**
   * @remarks
   * The domain name of the DNS record.
   * 
   * @example
   * example.com
   */
  name?: string;
  /**
   * @remarks
   * The value of the DNS record.
   * 
   * @example
   * 192.0.2.1
   */
  record?: string;
  /**
   * @remarks
   * The TTL of the DNS record, in seconds.
   * 
   * @example
   * 600
   */
  ttl?: number;
  /**
   * @remarks
   * The type of the DNS record, such as an A record.
   * 
   * @example
   * A
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'Name',
      record: 'Record',
      ttl: 'Ttl',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      record: 'string',
      ttl: 'number',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeIspFlushCacheTaskResponseBodyFlushCacheResultsDnsNodes extends $dara.Model {
  /**
   * @remarks
   * The list of DNS records returned by the DNS node.
   */
  answers?: DescribeIspFlushCacheTaskResponseBodyFlushCacheResultsDnsNodesAnswers[];
  /**
   * @remarks
   * The IP address of the DNS node.
   * 
   * @example
   * 192.0.2.1
   */
  nodeIp?: string;
  /**
   * @remarks
   * The name of the ISP to which the DNS node belongs.
   * 
   * @example
   * China Telecom
   */
  spName?: string;
  /**
   * @remarks
   * The cache refresh status of the DNS node.
   * 
   * @example
   * NOERROR
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      answers: 'Answers',
      nodeIp: 'NodeIp',
      spName: 'SpName',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      answers: { 'type': 'array', 'itemType': DescribeIspFlushCacheTaskResponseBodyFlushCacheResultsDnsNodesAnswers },
      nodeIp: 'string',
      spName: 'string',
      status: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.answers)) {
      $dara.Model.validateArray(this.answers);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeIspFlushCacheTaskResponseBodyFlushCacheResults extends $dara.Model {
  /**
   * @remarks
   * The list of DNS node refresh results in the region.
   */
  dnsNodes?: DescribeIspFlushCacheTaskResponseBodyFlushCacheResultsDnsNodes[];
  /**
   * @remarks
   * The province to which the DNS node belongs.
   * 
   * @example
   * Zhejiang Province
   */
  province?: string;
  static names(): { [key: string]: string } {
    return {
      dnsNodes: 'DnsNodes',
      province: 'Province',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dnsNodes: { 'type': 'array', 'itemType': DescribeIspFlushCacheTaskResponseBodyFlushCacheResultsDnsNodes },
      province: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.dnsNodes)) {
      $dara.Model.validateArray(this.dnsNodes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeIspFlushCacheTaskResponseBody extends $dara.Model {
  /**
   * @remarks
   * The time when the task was created. The time is displayed in UTC in the yyyy-MM-ddTHH:mmZ format.
   * 
   * @example
   * 2024-06-14T00:00Z
   */
  createTime?: string;
  /**
   * @remarks
   * The timestamp of the task creation time in milliseconds.
   * 
   * @example
   * 1718323200000
   */
  createTimestamp?: number;
  /**
   * @remarks
   * The domain name refreshed by the task.
   * 
   * @example
   * example.com
   */
  domainName?: string;
  /**
   * @remarks
   * The list of cache refresh results returned by region.
   */
  flushCacheResults?: DescribeIspFlushCacheTaskResponseBodyFlushCacheResults[];
  /**
   * @remarks
   * The ID of the cache refresh instance to which the task belongs.
   * 
   * @example
   * instance-123
   */
  instanceId?: string;
  /**
   * @remarks
   * The name of the cache refresh instance to which the task belongs.
   * 
   * @example
   * updated-name
   */
  instanceName?: string;
  /**
   * @remarks
   * The ISP refreshed by the task. A value of TELECOM indicates China Telecom.
   * 
   * @example
   * TELECOM
   */
  isp?: string;
  /**
   * @remarks
   * The unique request ID.
   * 
   * @example
   * 536E9CAD-DB30-4647-AC87-AA5CC38C5382
   */
  requestId?: string;
  /**
   * @remarks
   * The ID of the cache refresh task.
   * 
   * @example
   * 123
   */
  taskId?: string;
  /**
   * @remarks
   * The status of the task. Valid values: EXECUTING, SUCCESSFUL, and FAILED.
   * 
   * @example
   * EXECUTING
   */
  taskStatus?: string;
  static names(): { [key: string]: string } {
    return {
      createTime: 'CreateTime',
      createTimestamp: 'CreateTimestamp',
      domainName: 'DomainName',
      flushCacheResults: 'FlushCacheResults',
      instanceId: 'InstanceId',
      instanceName: 'InstanceName',
      isp: 'Isp',
      requestId: 'RequestId',
      taskId: 'TaskId',
      taskStatus: 'TaskStatus',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createTime: 'string',
      createTimestamp: 'number',
      domainName: 'string',
      flushCacheResults: { 'type': 'array', 'itemType': DescribeIspFlushCacheTaskResponseBodyFlushCacheResults },
      instanceId: 'string',
      instanceName: 'string',
      isp: 'string',
      requestId: 'string',
      taskId: 'string',
      taskStatus: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.flushCacheResults)) {
      $dara.Model.validateArray(this.flushCacheResults);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

