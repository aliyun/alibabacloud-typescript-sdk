// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListHoneypotProbeResponseBodyListControlNode extends $dara.Model {
  /**
   * @remarks
   * The instance ID of the ECS instance.
   * 
   * @example
   * i-uf6eq0rlvu1mkh0p****
   */
  ecsInstanceId?: string;
  /**
   * @remarks
   * The ID of the node.
   * 
   * @example
   * 8ec9da17-c0e7-4642-aad6-defc9722****
   */
  nodeId?: string;
  /**
   * @remarks
   * The name of the node.
   * 
   * @example
   * HoneypotNode1
   */
  nodeName?: string;
  static names(): { [key: string]: string } {
    return {
      ecsInstanceId: 'EcsInstanceId',
      nodeId: 'NodeId',
      nodeName: 'NodeName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ecsInstanceId: 'string',
      nodeId: 'string',
      nodeName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListHoneypotProbeResponseBodyList extends $dara.Model {
  /**
   * @remarks
   * The management node data.
   */
  controlNode?: ListHoneypotProbeResponseBodyListControlNode;
  /**
   * @remarks
   * The deployment time. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1669363825000
   */
  deployTime?: number;
  /**
   * @remarks
   * The name of the probe.
   * 
   * @example
   * prod-pinpoint-hd1b
   */
  displayName?: string;
  /**
   * @remarks
   * The local IP address bound to the probe.
   * 
   * @example
   * 33.53.XX.XX
   */
  hostIp?: string;
  /**
   * @remarks
   * The operating system type of the probe instance. Valid values:
   * 
   * - windows: Windows
   * - linux: Linux
   * 
   * @example
   * windows
   */
  osType?: string;
  /**
   * @remarks
   * The ID of the probe.
   * 
   * @example
   * 4d167bb3-dd09-4a6a-a179-d5d6a5b0****
   */
  probeId?: string;
  /**
   * @remarks
   * The type of the probe. Valid values:
   * 
   * - **host_probe**: host probe
   * - **vpc_black_hole_probe**: VPC blackhole probe
   * 
   * @example
   * host_probe
   */
  probeType?: string;
  /**
   * @remarks
   * The version of the probe.
   * 
   * @example
   * 18060096
   */
  probeVersion?: string;
  /**
   * @remarks
   * The status of the probe. Valid values:
   * - **installed**: installed successfully
   * - **install_failed**: installation failed
   * - **online**: online
   * - **offline**: offline
   * - **unnormal**: service exception
   * - **unprobe**: unauthorized
   * - **uninstalling**: uninstalling
   * - **uninstalled**: uninstalled successfully
   * - **uninstall_failed**: uninstallation failed
   * - **not_exist**: not installed
   * 
   * @example
   * online
   */
  status?: string;
  /**
   * @remarks
   * The UUID of the asset instance where the host probe resides.
   * 
   * @example
   * 49e25e0f-bb51-4a5a-a1b3-13a4ddaa****
   */
  uuid?: string;
  /**
   * @remarks
   * The ID of the VPC-connected instance where the VPC probe resides.
   * 
   * @example
   * vpc-5gu8iu68w9b472jbb****
   */
  vpcId?: string;
  static names(): { [key: string]: string } {
    return {
      controlNode: 'ControlNode',
      deployTime: 'DeployTime',
      displayName: 'DisplayName',
      hostIp: 'HostIp',
      osType: 'OsType',
      probeId: 'ProbeId',
      probeType: 'ProbeType',
      probeVersion: 'ProbeVersion',
      status: 'Status',
      uuid: 'Uuid',
      vpcId: 'VpcId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      controlNode: ListHoneypotProbeResponseBodyListControlNode,
      deployTime: 'number',
      displayName: 'string',
      hostIp: 'string',
      osType: 'string',
      probeId: 'string',
      probeType: 'string',
      probeVersion: 'string',
      status: 'string',
      uuid: 'string',
      vpcId: 'string',
    };
  }

  validate() {
    if(this.controlNode && typeof (this.controlNode as any).validate === 'function') {
      (this.controlNode as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListHoneypotProbeResponseBodyPageInfo extends $dara.Model {
  /**
   * @remarks
   * The number of honeypot probes returned on the current page.
   * 
   * @example
   * 20
   */
  count?: number;
  /**
   * @remarks
   * The current page number in a paging query.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The number of honeypot probes returned on each page in a paging query. Default value: **20**, which indicates that 20 honeypot probes are returned on each page.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of honeypot probes returned.
   * 
   * @example
   * 30
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      count: 'Count',
      currentPage: 'CurrentPage',
      pageSize: 'PageSize',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      count: 'number',
      currentPage: 'number',
      pageSize: 'number',
      totalCount: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListHoneypotProbeResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status code. A value of **200** indicates that the request is successful. A value other than **200** indicates that the request failed. You can identify the cause of the failure based on this code.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The HTTP status code of the response.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The list of honeypot probes.
   */
  list?: ListHoneypotProbeResponseBodyList[];
  /**
   * @remarks
   * The message returned for the request.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The pagination information.
   */
  pageInfo?: ListHoneypotProbeResponseBodyPageInfo;
  /**
   * @remarks
   * The ID of the request. The ID is a unique identifier generated by Alibaba Cloud for the request and can be used to troubleshoot issues.
   * 
   * @example
   * 4BC9E610-21BE-537F-82EF-144A60D5A970
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. Valid values:
   * - **true**: successful
   * - **false**: failed
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      httpStatusCode: 'HttpStatusCode',
      list: 'List',
      message: 'Message',
      pageInfo: 'PageInfo',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      httpStatusCode: 'number',
      list: { 'type': 'array', 'itemType': ListHoneypotProbeResponseBodyList },
      message: 'string',
      pageInfo: ListHoneypotProbeResponseBodyPageInfo,
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.list)) {
      $dara.Model.validateArray(this.list);
    }
    if(this.pageInfo && typeof (this.pageInfo as any).validate === 'function') {
      (this.pageInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

