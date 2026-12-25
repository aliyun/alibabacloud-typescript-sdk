// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import GatewayClient from '@alicloud/gateway-pop';
import OpenApi from '@alicloud/openapi-core';
import { OpenApiUtil, $OpenApiUtil }from '@alicloud/openapi-core';


import * as $_model from './models/model';
export * from './models/model';

export default class Client extends OpenApi {

  constructor(config: $OpenApiUtil.Config) {
    super(config);
    this._productId = "Ens";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "regional";
    this._endpointMap = {
      'cn-beijing': "ens.aliyuncs.com",
      'cn-chengdu': "ens.aliyuncs.com",
      'cn-hangzhou': "ens.aliyuncs.com",
      'cn-heyuan': "ens.aliyuncs.com",
      'cn-shanghai': "ens.aliyuncs.com",
      'cn-wulanchabu': "ens.aliyuncs.com",
      'cn-zhangjiakou': "ens.aliyuncs.com",
    };
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("ens", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
  }


  getEndpoint(productId: string, regionId: string, endpointRule: string, network: string, suffix: string, endpointMap: {[key: string ]: string}, endpoint: string): string {
    if (!$dara.isNull(endpoint)) {
      return endpoint;
    }

    if (!$dara.isNull(endpointMap) && !$dara.isNull(endpointMap[regionId])) {
      return endpointMap[regionId];
    }

    return OpenApiUtil.getEndpointRules(productId, regionId, endpointRule, network, suffix);
  }

  /**
   * Calls the AccosicateNetworkAcl operation to attach a network ACL to a network.
   * 
   * @param request - AccosicateNetworkAclRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AccosicateNetworkAclResponse
   */
  async accosicateNetworkAclWithOptions(request: $_model.AccosicateNetworkAclRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AccosicateNetworkAclResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.networkAclId)) {
      query["NetworkAclId"] = request.networkAclId;
    }

    if (!$dara.isNull(request.resource)) {
      query["Resource"] = request.resource;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AccosicateNetworkAcl",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AccosicateNetworkAclResponse>(await this.callApi(params, req, runtime), new $_model.AccosicateNetworkAclResponse({}));
  }

  /**
   * Calls the AccosicateNetworkAcl operation to attach a network ACL to a network.
   * 
   * @param request - AccosicateNetworkAclRequest
   * @returns AccosicateNetworkAclResponse
   */
  async accosicateNetworkAcl(request: $_model.AccosicateNetworkAclRequest): Promise<$_model.AccosicateNetworkAclResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.accosicateNetworkAclWithOptions(request, runtime);
  }

  /**
   * Adds one or more backend servers.
   * 
   * @remarks
   * - API call rate limit: 100 calls per second.
   * - Rate limit per user: 10 calls per second.
   * 
   * @param tmpReq - AddBackendServersRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddBackendServersResponse
   */
  async addBackendServersWithOptions(tmpReq: $_model.AddBackendServersRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AddBackendServersResponse> {
    tmpReq.validate();
    let request = new $_model.AddBackendServersShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.backendServers)) {
      request.backendServersShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.backendServers, "BackendServers", "json");
    }

    let query = { };
    if (!$dara.isNull(request.backendServersShrink)) {
      query["BackendServers"] = request.backendServersShrink;
    }

    if (!$dara.isNull(request.loadBalancerId)) {
      query["LoadBalancerId"] = request.loadBalancerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddBackendServers",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddBackendServersResponse>(await this.callApi(params, req, runtime), new $_model.AddBackendServersResponse({}));
  }

  /**
   * Adds one or more backend servers.
   * 
   * @remarks
   * - API call rate limit: 100 calls per second.
   * - Rate limit per user: 10 calls per second.
   * 
   * @param request - AddBackendServersRequest
   * @returns AddBackendServersResponse
   */
  async addBackendServers(request: $_model.AddBackendServersRequest): Promise<$_model.AddBackendServersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.addBackendServersWithOptions(request, runtime);
  }

  /**
   * Adds an IPv6 network interface and automatically assigns a public IP address.
   * 
   * @remarks
   * - API call rate: 100 calls per second.
   * - Call rate per user: 5 calls per second.
   * - Internal networks and IPv4 are not supported.
   * 
   * @param request - AddNetworkInterfaceToInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddNetworkInterfaceToInstanceResponse
   */
  async addNetworkInterfaceToInstanceWithOptions(request: $_model.AddNetworkInterfaceToInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AddNetworkInterfaceToInstanceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.autoStart)) {
      query["AutoStart"] = request.autoStart;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.networks)) {
      query["Networks"] = request.networks;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddNetworkInterfaceToInstance",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddNetworkInterfaceToInstanceResponse>(await this.callApi(params, req, runtime), new $_model.AddNetworkInterfaceToInstanceResponse({}));
  }

  /**
   * Adds an IPv6 network interface and automatically assigns a public IP address.
   * 
   * @remarks
   * - API call rate: 100 calls per second.
   * - Call rate per user: 5 calls per second.
   * - Internal networks and IPv4 are not supported.
   * 
   * @param request - AddNetworkInterfaceToInstanceRequest
   * @returns AddNetworkInterfaceToInstanceResponse
   */
  async addNetworkInterfaceToInstance(request: $_model.AddNetworkInterfaceToInstanceRequest): Promise<$_model.AddNetworkInterfaceToInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.addNetworkInterfaceToInstanceWithOptions(request, runtime);
  }

  /**
   * Adds a public EIP to a SNAT rule.
   * 
   * @param request - AddSnatIpForSnatEntryRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddSnatIpForSnatEntryResponse
   */
  async addSnatIpForSnatEntryWithOptions(request: $_model.AddSnatIpForSnatEntryRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AddSnatIpForSnatEntryResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.snatEntryId)) {
      query["SnatEntryId"] = request.snatEntryId;
    }

    if (!$dara.isNull(request.snatIp)) {
      query["SnatIp"] = request.snatIp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddSnatIpForSnatEntry",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddSnatIpForSnatEntryResponse>(await this.callApi(params, req, runtime), new $_model.AddSnatIpForSnatEntryResponse({}));
  }

  /**
   * Adds a public EIP to a SNAT rule.
   * 
   * @param request - AddSnatIpForSnatEntryRequest
   * @returns AddSnatIpForSnatEntryResponse
   */
  async addSnatIpForSnatEntry(request: $_model.AddSnatIpForSnatEntryRequest): Promise<$_model.AddSnatIpForSnatEntryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.addSnatIpForSnatEntryWithOptions(request, runtime);
  }

  /**
   * Invokes AssignPrivateIpAddresses to assign secondary private IP addresses to an elastic network interface controller (NIC).
   * 
   * @param request - AssignPrivateIpAddressesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AssignPrivateIpAddressesResponse
   */
  async assignPrivateIpAddressesWithOptions(request: $_model.AssignPrivateIpAddressesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AssignPrivateIpAddressesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.networkInterfaceId)) {
      query["NetworkInterfaceId"] = request.networkInterfaceId;
    }

    if (!$dara.isNull(request.vSwitchId)) {
      query["VSwitchId"] = request.vSwitchId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AssignPrivateIpAddresses",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AssignPrivateIpAddressesResponse>(await this.callApi(params, req, runtime), new $_model.AssignPrivateIpAddressesResponse({}));
  }

  /**
   * Invokes AssignPrivateIpAddresses to assign secondary private IP addresses to an elastic network interface controller (NIC).
   * 
   * @param request - AssignPrivateIpAddressesRequest
   * @returns AssignPrivateIpAddressesResponse
   */
  async assignPrivateIpAddresses(request: $_model.AssignPrivateIpAddressesRequest): Promise<$_model.AssignPrivateIpAddressesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.assignPrivateIpAddressesWithOptions(request, runtime);
  }

  /**
   * Associates an Elastic IP Address (EIP) with a cloud product instance on the same edge node.
   * 
   * @param request - AssociateEnsEipAddressRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AssociateEnsEipAddressResponse
   */
  async associateEnsEipAddressWithOptions(request: $_model.AssociateEnsEipAddressRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AssociateEnsEipAddressResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.allocationId)) {
      query["AllocationId"] = request.allocationId;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.instanceType)) {
      query["InstanceType"] = request.instanceType;
    }

    if (!$dara.isNull(request.standby)) {
      query["Standby"] = request.standby;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AssociateEnsEipAddress",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AssociateEnsEipAddressResponse>(await this.callApi(params, req, runtime), new $_model.AssociateEnsEipAddressResponse({}));
  }

  /**
   * Associates an Elastic IP Address (EIP) with a cloud product instance on the same edge node.
   * 
   * @param request - AssociateEnsEipAddressRequest
   * @returns AssociateEnsEipAddressResponse
   */
  async associateEnsEipAddress(request: $_model.AssociateEnsEipAddressRequest): Promise<$_model.AssociateEnsEipAddressResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.associateEnsEipAddressWithOptions(request, runtime);
  }

  /**
   * Invokes the AssociateHaVip operation to associate a high availability virtual IP address (HaVip) with an Edge Node Service (ENS) instance or an ENS elastic network interface controller (NIC).
   * 
   * @remarks
   * When you invoke this operation to associate a high availability virtual IP address (HaVip), take note of the following items:
   * - After a HaVip is associated, you do not need to restart the ENS instance. However, you must configure the HaVip on the elastic network interface controller (NIC) of the ENS instance.
   * - The HaVip and the ENS instance to be associated must belong to the same vSwitch.
   * - The ENS instance to be associated must be in the Running or Stopped state.
   * - The HaVip instance must be in the Available or InUse state.
   * - The AssociateHaVip operation is an asynchronous operation. After you invoke this operation, the system returns a request ID, but the HaVip is not immediately associated. The association task is still running in the background. You can invoke the DescribeHaVips operation to query the association status of the HaVip:
   *   + If the HaVip is in the Associating state, the HaVip is being associated.
   *   - If the HaVip is in the InUse state, the HaVip is associated.
   * 
   * @param request - AssociateHaVipRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AssociateHaVipResponse
   */
  async associateHaVipWithOptions(request: $_model.AssociateHaVipRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AssociateHaVipResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.haVipId)) {
      query["HaVipId"] = request.haVipId;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.instanceType)) {
      query["InstanceType"] = request.instanceType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AssociateHaVip",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AssociateHaVipResponse>(await this.callApi(params, req, runtime), new $_model.AssociateHaVipResponse({}));
  }

  /**
   * Invokes the AssociateHaVip operation to associate a high availability virtual IP address (HaVip) with an Edge Node Service (ENS) instance or an ENS elastic network interface controller (NIC).
   * 
   * @remarks
   * When you invoke this operation to associate a high availability virtual IP address (HaVip), take note of the following items:
   * - After a HaVip is associated, you do not need to restart the ENS instance. However, you must configure the HaVip on the elastic network interface controller (NIC) of the ENS instance.
   * - The HaVip and the ENS instance to be associated must belong to the same vSwitch.
   * - The ENS instance to be associated must be in the Running or Stopped state.
   * - The HaVip instance must be in the Available or InUse state.
   * - The AssociateHaVip operation is an asynchronous operation. After you invoke this operation, the system returns a request ID, but the HaVip is not immediately associated. The association task is still running in the background. You can invoke the DescribeHaVips operation to query the association status of the HaVip:
   *   + If the HaVip is in the Associating state, the HaVip is being associated.
   *   - If the HaVip is in the InUse state, the HaVip is associated.
   * 
   * @param request - AssociateHaVipRequest
   * @returns AssociateHaVipResponse
   */
  async associateHaVip(request: $_model.AssociateHaVipRequest): Promise<$_model.AssociateHaVipResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.associateHaVipWithOptions(request, runtime);
  }

  /**
   * Adds a secondary CIDR block to a network.
   * 
   * @remarks
   * The maximum number of secondary CIDR blocks that you can add to a network is as follows:
   * - A network supports up to five secondary IPv4 CIDR blocks.
   * 
   * @param request - AssociateNetworkCidrBlockRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AssociateNetworkCidrBlockResponse
   */
  async associateNetworkCidrBlockWithOptions(request: $_model.AssociateNetworkCidrBlockRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AssociateNetworkCidrBlockResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ipVersion)) {
      query["IpVersion"] = request.ipVersion;
    }

    if (!$dara.isNull(request.ipv6Isp)) {
      query["Ipv6Isp"] = request.ipv6Isp;
    }

    if (!$dara.isNull(request.networkId)) {
      query["NetworkId"] = request.networkId;
    }

    if (!$dara.isNull(request.secondaryCidrBlock)) {
      query["SecondaryCidrBlock"] = request.secondaryCidrBlock;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AssociateNetworkCidrBlock",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AssociateNetworkCidrBlockResponse>(await this.callApi(params, req, runtime), new $_model.AssociateNetworkCidrBlockResponse({}));
  }

  /**
   * Adds a secondary CIDR block to a network.
   * 
   * @remarks
   * The maximum number of secondary CIDR blocks that you can add to a network is as follows:
   * - A network supports up to five secondary IPv4 CIDR blocks.
   * 
   * @param request - AssociateNetworkCidrBlockRequest
   * @returns AssociateNetworkCidrBlockResponse
   */
  async associateNetworkCidrBlock(request: $_model.AssociateNetworkCidrBlockRequest): Promise<$_model.AssociateNetworkCidrBlockResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.associateNetworkCidrBlockWithOptions(request, runtime);
  }

  /**
   * Mounts a data cloud disk to an ENS instance.
   * 
   * @param request - AttachDiskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AttachDiskResponse
   */
  async attachDiskWithOptions(request: $_model.AttachDiskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AttachDiskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.deleteWithInstance)) {
      query["DeleteWithInstance"] = request.deleteWithInstance;
    }

    if (!$dara.isNull(request.diskId)) {
      query["DiskId"] = request.diskId;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AttachDisk",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AttachDiskResponse>(await this.callApi(params, req, runtime), new $_model.AttachDiskResponse({}));
  }

  /**
   * Mounts a data cloud disk to an ENS instance.
   * 
   * @param request - AttachDiskRequest
   * @returns AttachDiskResponse
   */
  async attachDisk(request: $_model.AttachDiskRequest): Promise<$_model.AttachDiskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.attachDiskWithOptions(request, runtime);
  }

  /**
   * Adds an Edge Node Service (ENS) instance to Container Service for Kubernetes.
   * 
   * @remarks
   * - Rate limit per user: 10 calls per second.
   * - After the command script is successfully executed, the instance automatically restarts.
   * - Instance requirements: The minimum instance specification is 2 vCPUs and 4 GiB of memory, and the image must be CentOS 7.4 or later.
   * <props="china">Before you call this operation, you must [activate Container Service for Kubernetes](https://cs.console.aliyun.com/#/k8s/overview).
   * 
   * @param request - AttachEnsInstancesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AttachEnsInstancesResponse
   */
  async attachEnsInstancesWithOptions(request: $_model.AttachEnsInstancesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AttachEnsInstancesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.scripts)) {
      query["Scripts"] = request.scripts;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AttachEnsInstances",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AttachEnsInstancesResponse>(await this.callApi(params, req, runtime), new $_model.AttachEnsInstancesResponse({}));
  }

  /**
   * Adds an Edge Node Service (ENS) instance to Container Service for Kubernetes.
   * 
   * @remarks
   * - Rate limit per user: 10 calls per second.
   * - After the command script is successfully executed, the instance automatically restarts.
   * - Instance requirements: The minimum instance specification is 2 vCPUs and 4 GiB of memory, and the image must be CentOS 7.4 or later.
   * <props="china">Before you call this operation, you must [activate Container Service for Kubernetes](https://cs.console.aliyun.com/#/k8s/overview).
   * 
   * @param request - AttachEnsInstancesRequest
   * @returns AttachEnsInstancesResponse
   */
  async attachEnsInstances(request: $_model.AttachEnsInstancesRequest): Promise<$_model.AttachEnsInstancesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.attachEnsInstancesWithOptions(request, runtime);
  }

  /**
   * Attaches an SDG to the corresponding AIC instance.
   * 
   * @param tmpReq - AttachInstanceSDGRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AttachInstanceSDGResponse
   */
  async attachInstanceSDGWithOptions(tmpReq: $_model.AttachInstanceSDGRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AttachInstanceSDGResponse> {
    tmpReq.validate();
    let request = new $_model.AttachInstanceSDGShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.instanceIds)) {
      request.instanceIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.instanceIds, "InstanceIds", "json");
    }

    if (!$dara.isNull(tmpReq.loadOpt)) {
      request.loadOptShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.loadOpt, "LoadOpt", "json");
    }

    let query = { };
    if (!$dara.isNull(request.diskAccessProtocol)) {
      query["DiskAccessProtocol"] = request.diskAccessProtocol;
    }

    if (!$dara.isNull(request.diskType)) {
      query["DiskType"] = request.diskType;
    }

    if (!$dara.isNull(request.instanceIdsShrink)) {
      query["InstanceIds"] = request.instanceIdsShrink;
    }

    if (!$dara.isNull(request.loadOptShrink)) {
      query["LoadOpt"] = request.loadOptShrink;
    }

    if (!$dara.isNull(request.SDGId)) {
      query["SDGId"] = request.SDGId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AttachInstanceSDG",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AttachInstanceSDGResponse>(await this.callApi(params, req, runtime), new $_model.AttachInstanceSDGResponse({}));
  }

  /**
   * Attaches an SDG to the corresponding AIC instance.
   * 
   * @param request - AttachInstanceSDGRequest
   * @returns AttachInstanceSDGResponse
   */
  async attachInstanceSDG(request: $_model.AttachInstanceSDGRequest): Promise<$_model.AttachInstanceSDGResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.attachInstanceSDGWithOptions(request, runtime);
  }

  /**
   * Adds existing instances to a node pool. You can call this operation to add existing Edge Node Service (ENS) instances to an ECK cluster as worker nodes, or to re-add node instances to a node pool after they are removed.
   * 
   * @param tmpReq - AttachInstancesToNodePoolRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AttachInstancesToNodePoolResponse
   */
  async attachInstancesToNodePoolWithOptions(tmpReq: $_model.AttachInstancesToNodePoolRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AttachInstancesToNodePoolResponse> {
    tmpReq.validate();
    let request = new $_model.AttachInstancesToNodePoolShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.instances)) {
      request.instancesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.instances, "Instances", "json");
    }

    let query = { };
    if (!$dara.isNull(request.clusterId)) {
      query["ClusterId"] = request.clusterId;
    }

    if (!$dara.isNull(request.instancesShrink)) {
      query["Instances"] = request.instancesShrink;
    }

    if (!$dara.isNull(request.nodepoolId)) {
      query["NodepoolId"] = request.nodepoolId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AttachInstancesToNodePool",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AttachInstancesToNodePoolResponse>(await this.callApi(params, req, runtime), new $_model.AttachInstancesToNodePoolResponse({}));
  }

  /**
   * Adds existing instances to a node pool. You can call this operation to add existing Edge Node Service (ENS) instances to an ECK cluster as worker nodes, or to re-add node instances to a node pool after they are removed.
   * 
   * @param request - AttachInstancesToNodePoolRequest
   * @returns AttachInstancesToNodePoolResponse
   */
  async attachInstancesToNodePool(request: $_model.AttachInstancesToNodePoolRequest): Promise<$_model.AttachInstancesToNodePoolResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.attachInstancesToNodePoolWithOptions(request, runtime);
  }

  /**
   * Attaches an SSH key pair to up to 30 specified instances in a single request.
   * 
   * @remarks
   * ## Operation description
   * This batch API operation attaches a key pair to instances. You can only perform this operation on stopped instances.
   * - A maximum of 30 instances can be specified in a single request.
   * - At least one of key_pair_name and key_pair_id must be specified.
   * - Pass key_pair_id when you call this operation. The key_pair_name parameter will be deprecated.
   * 
   * @param tmpReq - AttachKeyPairRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AttachKeyPairResponse
   */
  async attachKeyPairWithOptions(tmpReq: $_model.AttachKeyPairRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AttachKeyPairResponse> {
    tmpReq.validate();
    let request = new $_model.AttachKeyPairShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.instanceIds)) {
      request.instanceIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.instanceIds, "InstanceIds", "json");
    }

    let query = { };
    if (!$dara.isNull(request.instanceIdsShrink)) {
      query["InstanceIds"] = request.instanceIdsShrink;
    }

    if (!$dara.isNull(request.keyPairId)) {
      query["KeyPairId"] = request.keyPairId;
    }

    if (!$dara.isNull(request.keyPairName)) {
      query["KeyPairName"] = request.keyPairName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AttachKeyPair",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AttachKeyPairResponse>(await this.callApi(params, req, runtime), new $_model.AttachKeyPairResponse({}));
  }

  /**
   * Attaches an SSH key pair to up to 30 specified instances in a single request.
   * 
   * @remarks
   * ## Operation description
   * This batch API operation attaches a key pair to instances. You can only perform this operation on stopped instances.
   * - A maximum of 30 instances can be specified in a single request.
   * - At least one of key_pair_name and key_pair_id must be specified.
   * - Pass key_pair_id when you call this operation. The key_pair_name parameter will be deprecated.
   * 
   * @param request - AttachKeyPairRequest
   * @returns AttachKeyPairResponse
   */
  async attachKeyPair(request: $_model.AttachKeyPairRequest): Promise<$_model.AttachKeyPairResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.attachKeyPairWithOptions(request, runtime);
  }

  /**
   * Invokes AttachNetworkInterface to attach elastic network interfaces (ENIs), which act as a network interface controller (NIC), to an ENS instance.
   * 
   * @remarks
   * When you invoke this operation, note the following:
   * - The elastic network interfaces (ENIs), which function as a network interface controller (NIC), must be in the Available state.
   * - Each of the elastic network interfaces (ENIs) can be attached to only one instance in the same zone and VPC at a time.
   * - The instance must be in the Stopped state.
   * - Up to 10 elastic network interfaces (ENIs) can be attached to an instance.
   * - This operation is asynchronous. After you successfully invoke the operation, you can query the status of the elastic network interfaces (ENIs) to check the operation result.
   * 
   * @param request - AttachNetworkInterfaceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AttachNetworkInterfaceResponse
   */
  async attachNetworkInterfaceWithOptions(request: $_model.AttachNetworkInterfaceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AttachNetworkInterfaceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.networkInterfaceId)) {
      query["NetworkInterfaceId"] = request.networkInterfaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AttachNetworkInterface",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AttachNetworkInterfaceResponse>(await this.callApi(params, req, runtime), new $_model.AttachNetworkInterfaceResponse({}));
  }

  /**
   * Invokes AttachNetworkInterface to attach elastic network interfaces (ENIs), which act as a network interface controller (NIC), to an ENS instance.
   * 
   * @remarks
   * When you invoke this operation, note the following:
   * - The elastic network interfaces (ENIs), which function as a network interface controller (NIC), must be in the Available state.
   * - Each of the elastic network interfaces (ENIs) can be attached to only one instance in the same zone and VPC at a time.
   * - The instance must be in the Stopped state.
   * - Up to 10 elastic network interfaces (ENIs) can be attached to an instance.
   * - This operation is asynchronous. After you successfully invoke the operation, you can query the status of the elastic network interfaces (ENIs) to check the operation result.
   * 
   * @param request - AttachNetworkInterfaceRequest
   * @returns AttachNetworkInterfaceResponse
   */
  async attachNetworkInterface(request: $_model.AttachNetworkInterfaceRequest): Promise<$_model.AttachNetworkInterfaceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.attachNetworkInterfaceWithOptions(request, runtime);
  }

  /**
   * Calls AuthorizeSecurityGroup to configure inbound access permissions for a security group, allowing or denying other devices from sending inbound traffic to instances in the security group.
   * 
   * @param request - AuthorizeSecurityGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AuthorizeSecurityGroupResponse
   */
  async authorizeSecurityGroupWithOptions(request: $_model.AuthorizeSecurityGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AuthorizeSecurityGroupResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ipProtocol)) {
      query["IpProtocol"] = request.ipProtocol;
    }

    if (!$dara.isNull(request.policy)) {
      query["Policy"] = request.policy;
    }

    if (!$dara.isNull(request.portRange)) {
      query["PortRange"] = request.portRange;
    }

    if (!$dara.isNull(request.priority)) {
      query["Priority"] = request.priority;
    }

    if (!$dara.isNull(request.securityGroupId)) {
      query["SecurityGroupId"] = request.securityGroupId;
    }

    if (!$dara.isNull(request.sourceCidrIp)) {
      query["SourceCidrIp"] = request.sourceCidrIp;
    }

    if (!$dara.isNull(request.sourcePortRange)) {
      query["SourcePortRange"] = request.sourcePortRange;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AuthorizeSecurityGroup",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AuthorizeSecurityGroupResponse>(await this.callApi(params, req, runtime), new $_model.AuthorizeSecurityGroupResponse({}));
  }

  /**
   * Calls AuthorizeSecurityGroup to configure inbound access permissions for a security group, allowing or denying other devices from sending inbound traffic to instances in the security group.
   * 
   * @param request - AuthorizeSecurityGroupRequest
   * @returns AuthorizeSecurityGroupResponse
   */
  async authorizeSecurityGroup(request: $_model.AuthorizeSecurityGroupRequest): Promise<$_model.AuthorizeSecurityGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.authorizeSecurityGroupWithOptions(request, runtime);
  }

  /**
   * Invokes AuthorizeSecurityGroupEgress to specify the outbound access permissions for a security group, allowing or denying instances in the security group to send outbound traffic to other devices.
   * 
   * @remarks
   * In the API documentation for security groups, the initiator of traffic is the source, and the receiver of data transmission is the destination.
   * 
   * @param request - AuthorizeSecurityGroupEgressRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AuthorizeSecurityGroupEgressResponse
   */
  async authorizeSecurityGroupEgressWithOptions(request: $_model.AuthorizeSecurityGroupEgressRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AuthorizeSecurityGroupEgressResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.destCidrIp)) {
      query["DestCidrIp"] = request.destCidrIp;
    }

    if (!$dara.isNull(request.ipProtocol)) {
      query["IpProtocol"] = request.ipProtocol;
    }

    if (!$dara.isNull(request.policy)) {
      query["Policy"] = request.policy;
    }

    if (!$dara.isNull(request.portRange)) {
      query["PortRange"] = request.portRange;
    }

    if (!$dara.isNull(request.priority)) {
      query["Priority"] = request.priority;
    }

    if (!$dara.isNull(request.securityGroupId)) {
      query["SecurityGroupId"] = request.securityGroupId;
    }

    if (!$dara.isNull(request.sourcePortRange)) {
      query["SourcePortRange"] = request.sourcePortRange;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AuthorizeSecurityGroupEgress",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AuthorizeSecurityGroupEgressResponse>(await this.callApi(params, req, runtime), new $_model.AuthorizeSecurityGroupEgressResponse({}));
  }

  /**
   * Invokes AuthorizeSecurityGroupEgress to specify the outbound access permissions for a security group, allowing or denying instances in the security group to send outbound traffic to other devices.
   * 
   * @remarks
   * In the API documentation for security groups, the initiator of traffic is the source, and the receiver of data transmission is the destination.
   * 
   * @param request - AuthorizeSecurityGroupEgressRequest
   * @returns AuthorizeSecurityGroupEgressResponse
   */
  async authorizeSecurityGroupEgress(request: $_model.AuthorizeSecurityGroupEgressRequest): Promise<$_model.AuthorizeSecurityGroupEgressResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.authorizeSecurityGroupEgressWithOptions(request, runtime);
  }

  /**
   * Migrates instances associated with a specified event in batches, and supports immediate or scheduled execution.
   * 
   * @remarks
   * ## Request description
   * - This O&M operation currently supports only the following event type: Instance:SystemUpgrade.Migrate (migration required due to underlying upgrades).
   * 
   * @param tmpReq - BatchEventMigrateInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns BatchEventMigrateInstanceResponse
   */
  async batchEventMigrateInstanceWithOptions(tmpReq: $_model.BatchEventMigrateInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.BatchEventMigrateInstanceResponse> {
    tmpReq.validate();
    let request = new $_model.BatchEventMigrateInstanceShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.eventInfos)) {
      request.eventInfosShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.eventInfos, "EventInfos", "json");
    }

    let query = { };
    if (!$dara.isNull(request.eventInfosShrink)) {
      query["EventInfos"] = request.eventInfosShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "BatchEventMigrateInstance",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.BatchEventMigrateInstanceResponse>(await this.callApi(params, req, runtime), new $_model.BatchEventMigrateInstanceResponse({}));
  }

  /**
   * Migrates instances associated with a specified event in batches, and supports immediate or scheduled execution.
   * 
   * @remarks
   * ## Request description
   * - This O&M operation currently supports only the following event type: Instance:SystemUpgrade.Migrate (migration required due to underlying upgrades).
   * 
   * @param request - BatchEventMigrateInstanceRequest
   * @returns BatchEventMigrateInstanceResponse
   */
  async batchEventMigrateInstance(request: $_model.BatchEventMigrateInstanceRequest): Promise<$_model.BatchEventMigrateInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.batchEventMigrateInstanceWithOptions(request, runtime);
  }

  /**
   * Restarts events for specified resources immediately or on a schedule in batches.
   * 
   * @remarks
   * - This O&M operation currently supports only the following event type: Instance:SystemMaintenance.Reboot (instance restart due to system maintenance).
   * 
   * @param tmpReq - BatchEventRebootInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns BatchEventRebootInstanceResponse
   */
  async batchEventRebootInstanceWithOptions(tmpReq: $_model.BatchEventRebootInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.BatchEventRebootInstanceResponse> {
    tmpReq.validate();
    let request = new $_model.BatchEventRebootInstanceShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.eventInfos)) {
      request.eventInfosShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.eventInfos, "EventInfos", "json");
    }

    let query = { };
    if (!$dara.isNull(request.eventInfosShrink)) {
      query["EventInfos"] = request.eventInfosShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "BatchEventRebootInstance",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.BatchEventRebootInstanceResponse>(await this.callApi(params, req, runtime), new $_model.BatchEventRebootInstanceResponse({}));
  }

  /**
   * Restarts events for specified resources immediately or on a schedule in batches.
   * 
   * @remarks
   * - This O&M operation currently supports only the following event type: Instance:SystemMaintenance.Reboot (instance restart due to system maintenance).
   * 
   * @param request - BatchEventRebootInstanceRequest
   * @returns BatchEventRebootInstanceResponse
   */
  async batchEventRebootInstance(request: $_model.BatchEventRebootInstanceRequest): Promise<$_model.BatchEventRebootInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.batchEventRebootInstanceWithOptions(request, runtime);
  }

  /**
   * Redeploys the specified resources immediately or on a schedule in batches.
   * 
   * @remarks
   * - This O&M operation currently supports only the following event types: Instance:SystemFailure.Redeploy (instance redeployment due to system failures) and Instance:SystemMaintenance.Redeploy (instance redeployment due to system maintenance).
   * 
   * @param tmpReq - BatchEventRedeployInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns BatchEventRedeployInstanceResponse
   */
  async batchEventRedeployInstanceWithOptions(tmpReq: $_model.BatchEventRedeployInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.BatchEventRedeployInstanceResponse> {
    tmpReq.validate();
    let request = new $_model.BatchEventRedeployInstanceShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.eventInfos)) {
      request.eventInfosShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.eventInfos, "EventInfos", "json");
    }

    let query = { };
    if (!$dara.isNull(request.eventInfosShrink)) {
      query["EventInfos"] = request.eventInfosShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "BatchEventRedeployInstance",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.BatchEventRedeployInstanceResponse>(await this.callApi(params, req, runtime), new $_model.BatchEventRedeployInstanceResponse({}));
  }

  /**
   * Redeploys the specified resources immediately or on a schedule in batches.
   * 
   * @remarks
   * - This O&M operation currently supports only the following event types: Instance:SystemFailure.Redeploy (instance redeployment due to system failures) and Instance:SystemMaintenance.Redeploy (instance redeployment due to system maintenance).
   * 
   * @param request - BatchEventRedeployInstanceRequest
   * @returns BatchEventRedeployInstanceResponse
   */
  async batchEventRedeployInstance(request: $_model.BatchEventRedeployInstanceRequest): Promise<$_model.BatchEventRedeployInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.batchEventRedeployInstanceWithOptions(request, runtime);
  }

  /**
   * 清理分发数据
   * 
   * @param request - CleanDistDataRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CleanDistDataResponse
   */
  async cleanDistDataWithOptions(request: $_model.CleanDistDataRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CleanDistDataResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appId)) {
      query["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.dataName)) {
      query["DataName"] = request.dataName;
    }

    if (!$dara.isNull(request.dataVersion)) {
      query["DataVersion"] = request.dataVersion;
    }

    if (!$dara.isNull(request.ensRegionId)) {
      query["EnsRegionId"] = request.ensRegionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CleanDistData",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CleanDistDataResponse>(await this.callApi(params, req, runtime), new $_model.CleanDistDataResponse({}));
  }

  /**
   * 清理分发数据
   * 
   * @param request - CleanDistDataRequest
   * @returns CleanDistDataResponse
   */
  async cleanDistData(request: $_model.CleanDistDataRequest): Promise<$_model.CleanDistDataResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.cleanDistDataWithOptions(request, runtime);
  }

  /**
   * Copies an SDG across edge zones.
   * 
   * @param tmpReq - CopySDGRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CopySDGResponse
   */
  async copySDGWithOptions(tmpReq: $_model.CopySDGRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CopySDGResponse> {
    tmpReq.validate();
    let request = new $_model.CopySDGShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.destinationRegionIds)) {
      request.destinationRegionIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.destinationRegionIds, "DestinationRegionIds", "json");
    }

    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CopySDG",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CopySDGResponse>(await this.callApi(params, req, runtime), new $_model.CopySDGResponse({}));
  }

  /**
   * Copies an SDG across edge zones.
   * 
   * @param request - CopySDGRequest
   * @returns CopySDGResponse
   */
  async copySDG(request: $_model.CopySDGRequest): Promise<$_model.CopySDGResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.copySDGWithOptions(request, runtime);
  }

  /**
   * Calls CopySnapshot to copy a snapshot across edge zones.
   * 
   * @param tmpReq - CopySnapshotRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CopySnapshotResponse
   */
  async copySnapshotWithOptions(tmpReq: $_model.CopySnapshotRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CopySnapshotResponse> {
    tmpReq.validate();
    let request = new $_model.CopySnapshotShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.destinationRegionIds)) {
      request.destinationRegionIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.destinationRegionIds, "DestinationRegionIds", "json");
    }

    let query = { };
    if (!$dara.isNull(request.destinationRegionIdsShrink)) {
      query["DestinationRegionIds"] = request.destinationRegionIdsShrink;
    }

    if (!$dara.isNull(request.destinationSnapshotDescription)) {
      query["DestinationSnapshotDescription"] = request.destinationSnapshotDescription;
    }

    if (!$dara.isNull(request.destinationSnapshotName)) {
      query["DestinationSnapshotName"] = request.destinationSnapshotName;
    }

    if (!$dara.isNull(request.instanceBillingCycle)) {
      query["InstanceBillingCycle"] = request.instanceBillingCycle;
    }

    if (!$dara.isNull(request.snapshotId)) {
      query["SnapshotId"] = request.snapshotId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CopySnapshot",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CopySnapshotResponse>(await this.callApi(params, req, runtime), new $_model.CopySnapshotResponse({}));
  }

  /**
   * Calls CopySnapshot to copy a snapshot across edge zones.
   * 
   * @param request - CopySnapshotRequest
   * @returns CopySnapshotResponse
   */
  async copySnapshot(request: $_model.CopySnapshotRequest): Promise<$_model.CopySnapshotResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.copySnapshotWithOptions(request, runtime);
  }

  /**
   * Creates ARM board servers.
   * 
   * @param request - CreateARMServerInstancesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateARMServerInstancesResponse
   */
  async createARMServerInstancesWithOptions(request: $_model.CreateARMServerInstancesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateARMServerInstancesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.amount)) {
      query["Amount"] = request.amount;
    }

    if (!$dara.isNull(request.autoRenew)) {
      query["AutoRenew"] = request.autoRenew;
    }

    if (!$dara.isNull(request.autoUseCoupon)) {
      query["AutoUseCoupon"] = request.autoUseCoupon;
    }

    if (!$dara.isNull(request.cidr)) {
      query["Cidr"] = request.cidr;
    }

    if (!$dara.isNull(request.ensRegionId)) {
      query["EnsRegionId"] = request.ensRegionId;
    }

    if (!$dara.isNull(request.environmentVar)) {
      query["EnvironmentVar"] = request.environmentVar;
    }

    if (!$dara.isNull(request.frequency)) {
      query["Frequency"] = request.frequency;
    }

    if (!$dara.isNull(request.imageId)) {
      query["ImageId"] = request.imageId;
    }

    if (!$dara.isNull(request.instanceBillingCycle)) {
      query["InstanceBillingCycle"] = request.instanceBillingCycle;
    }

    if (!$dara.isNull(request.instanceType)) {
      query["InstanceType"] = request.instanceType;
    }

    if (!$dara.isNull(request.keyPairName)) {
      query["KeyPairName"] = request.keyPairName;
    }

    if (!$dara.isNull(request.nameSpace)) {
      query["NameSpace"] = request.nameSpace;
    }

    if (!$dara.isNull(request.payType)) {
      query["PayType"] = request.payType;
    }

    if (!$dara.isNull(request.period)) {
      query["Period"] = request.period;
    }

    if (!$dara.isNull(request.periodUnit)) {
      query["PeriodUnit"] = request.periodUnit;
    }

    if (!$dara.isNull(request.resolution)) {
      query["Resolution"] = request.resolution;
    }

    if (!$dara.isNull(request.serverName)) {
      query["ServerName"] = request.serverName;
    }

    if (!$dara.isNull(request.serverType)) {
      query["ServerType"] = request.serverType;
    }

    if (!$dara.isNull(request.tag)) {
      query["Tag"] = request.tag;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateARMServerInstances",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateARMServerInstancesResponse>(await this.callApi(params, req, runtime), new $_model.CreateARMServerInstancesResponse({}));
  }

  /**
   * Creates ARM board servers.
   * 
   * @param request - CreateARMServerInstancesRequest
   * @returns CreateARMServerInstancesResponse
   */
  async createARMServerInstances(request: $_model.CreateARMServerInstancesRequest): Promise<$_model.CreateARMServerInstancesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createARMServerInstancesWithOptions(request, runtime);
  }

  /**
   * Creates an edge application service to host edge services on containers (virtual devices), bare metal instances, or virtual machines.
   * 
   * @param request - CreateApplicationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateApplicationResponse
   */
  async createApplicationWithOptions(request: $_model.CreateApplicationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateApplicationResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.template)) {
      query["Template"] = request.template;
    }

    if (!$dara.isNull(request.timeout)) {
      query["Timeout"] = request.timeout;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateApplication",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateApplicationResponse>(await this.callApi(params, req, runtime), new $_model.CreateApplicationResponse({}));
  }

  /**
   * Creates an edge application service to host edge services on containers (virtual devices), bare metal instances, or virtual machines.
   * 
   * @param request - CreateApplicationRequest
   * @returns CreateApplicationResponse
   */
  async createApplication(request: $_model.CreateApplicationRequest): Promise<$_model.CreateApplicationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createApplicationWithOptions(request, runtime);
  }

  /**
   * Creates a classic virtual private cloud (VPC).
   * 
   * @param request - CreateClassicNetworkRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateClassicNetworkResponse
   */
  async createClassicNetworkWithOptions(request: $_model.CreateClassicNetworkRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateClassicNetworkResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.cidrBlock)) {
      query["CidrBlock"] = request.cidrBlock;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.ensRegionId)) {
      query["EnsRegionId"] = request.ensRegionId;
    }

    if (!$dara.isNull(request.networkName)) {
      query["NetworkName"] = request.networkName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateClassicNetwork",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateClassicNetworkResponse>(await this.callApi(params, req, runtime), new $_model.CreateClassicNetworkResponse({}));
  }

  /**
   * Creates a classic virtual private cloud (VPC).
   * 
   * @param request - CreateClassicNetworkRequest
   * @returns CreateClassicNetworkResponse
   */
  async createClassicNetwork(request: $_model.CreateClassicNetworkRequest): Promise<$_model.CreateClassicNetworkResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createClassicNetworkWithOptions(request, runtime);
  }

  /**
   * Creates an edge container cluster.
   * 
   * @remarks
   * - Rate limit per user: 10 calls per second.
   * - Cluster creation is an asynchronous operation. After you call this operation, you must wait 10 to 20 minutes for the cluster to be initialized. During this process, you can call the DescribeClustersV1 operation to query the cluster creation status. After the cluster is created, you can call the DescribeClusterUserKubeconfig operation to obtain the cluster certificate.
   * 
   * @param tmpReq - CreateClusterRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateClusterResponse
   */
  async createClusterWithOptions(tmpReq: $_model.CreateClusterRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateClusterResponse> {
    tmpReq.validate();
    let request = new $_model.CreateClusterShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.controlPlaneConfig)) {
      request.controlPlaneConfigShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.controlPlaneConfig, "ControlPlaneConfig", "json");
    }

    if (!$dara.isNull(tmpReq.podVswitchIds)) {
      request.podVswitchIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.podVswitchIds, "PodVswitchIds", "json");
    }

    if (!$dara.isNull(tmpReq.vswitchIds)) {
      request.vswitchIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.vswitchIds, "VswitchIds", "json");
    }

    let query = { };
    if (!$dara.isNull(request.clusterType)) {
      query["ClusterType"] = request.clusterType;
    }

    if (!$dara.isNull(request.containerCidr)) {
      query["ContainerCidr"] = request.containerCidr;
    }

    if (!$dara.isNull(request.controlPlaneConfigShrink)) {
      query["ControlPlaneConfig"] = request.controlPlaneConfigShrink;
    }

    if (!$dara.isNull(request.ensRegionId)) {
      query["EnsRegionId"] = request.ensRegionId;
    }

    if (!$dara.isNull(request.isp)) {
      query["Isp"] = request.isp;
    }

    if (!$dara.isNull(request.kubernetesVersion)) {
      query["KubernetesVersion"] = request.kubernetesVersion;
    }

    if (!$dara.isNull(request.loadBalancerId)) {
      query["LoadBalancerId"] = request.loadBalancerId;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.natGatewayId)) {
      query["NatGatewayId"] = request.natGatewayId;
    }

    if (!$dara.isNull(request.podVswitchIdsShrink)) {
      query["PodVswitchIds"] = request.podVswitchIdsShrink;
    }

    if (!$dara.isNull(request.profile)) {
      query["Profile"] = request.profile;
    }

    if (!$dara.isNull(request.publicAccess)) {
      query["PublicAccess"] = request.publicAccess;
    }

    if (!$dara.isNull(request.serviceCidr)) {
      query["ServiceCidr"] = request.serviceCidr;
    }

    if (!$dara.isNull(request.vpcId)) {
      query["VpcId"] = request.vpcId;
    }

    if (!$dara.isNull(request.vswitchIdsShrink)) {
      query["VswitchIds"] = request.vswitchIdsShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateCluster",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateClusterResponse>(await this.callApi(params, req, runtime), new $_model.CreateClusterResponse({}));
  }

  /**
   * Creates an edge container cluster.
   * 
   * @remarks
   * - Rate limit per user: 10 calls per second.
   * - Cluster creation is an asynchronous operation. After you call this operation, you must wait 10 to 20 minutes for the cluster to be initialized. During this process, you can call the DescribeClustersV1 operation to query the cluster creation status. After the cluster is created, you can call the DescribeClusterUserKubeconfig operation to obtain the cluster certificate.
   * 
   * @param request - CreateClusterRequest
   * @returns CreateClusterResponse
   */
  async createCluster(request: $_model.CreateClusterRequest): Promise<$_model.CreateClusterResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createClusterWithOptions(request, runtime);
  }

  /**
   * A node pool is a logical collection of nodes with identical attributes that enables unified management and O&M operations such as node upgrades and elastic scaling. You can further leverage the automated O&M capabilities of node pools to reduce O&M costs through features such as automatic OS CVE vulnerability remediation, automatic recovery of faulty nodes, and automatic version upgrades for kubelet and containerd. You can call the CreateClusterNodePool operation to create a node pool for a cluster.
   * 
   * @remarks
   * - Rate limit per user: 10 calls per second.
   * - Creating a cluster is an asynchronous operation. After the API call returns, you must wait 10 to 20 minutes for the cluster initialization to complete. During this process, you can call the DescribeClustersV1 operation to query the cluster creation status. After the cluster is created, you can call the DescribeClusterUserKubeconfig operation to obtain the cluster certificate.
   * 
   * @param tmpReq - CreateClusterNodePoolRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateClusterNodePoolResponse
   */
  async createClusterNodePoolWithOptions(tmpReq: $_model.CreateClusterNodePoolRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateClusterNodePoolResponse> {
    tmpReq.validate();
    let request = new $_model.CreateClusterNodePoolShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.kubernetesConfig)) {
      request.kubernetesConfigShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.kubernetesConfig, "KubernetesConfig", "json");
    }

    if (!$dara.isNull(tmpReq.nodepoolInfo)) {
      request.nodepoolInfoShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.nodepoolInfo, "NodepoolInfo", "json");
    }

    if (!$dara.isNull(tmpReq.scalingGroup)) {
      request.scalingGroupShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.scalingGroup, "ScalingGroup", "json");
    }

    let query = { };
    if (!$dara.isNull(request.clusterId)) {
      query["ClusterId"] = request.clusterId;
    }

    if (!$dara.isNull(request.kubernetesConfigShrink)) {
      query["KubernetesConfig"] = request.kubernetesConfigShrink;
    }

    if (!$dara.isNull(request.nodepoolInfoShrink)) {
      query["NodepoolInfo"] = request.nodepoolInfoShrink;
    }

    if (!$dara.isNull(request.scalingGroupShrink)) {
      query["ScalingGroup"] = request.scalingGroupShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateClusterNodePool",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateClusterNodePoolResponse>(await this.callApi(params, req, runtime), new $_model.CreateClusterNodePoolResponse({}));
  }

  /**
   * A node pool is a logical collection of nodes with identical attributes that enables unified management and O&M operations such as node upgrades and elastic scaling. You can further leverage the automated O&M capabilities of node pools to reduce O&M costs through features such as automatic OS CVE vulnerability remediation, automatic recovery of faulty nodes, and automatic version upgrades for kubelet and containerd. You can call the CreateClusterNodePool operation to create a node pool for a cluster.
   * 
   * @remarks
   * - Rate limit per user: 10 calls per second.
   * - Creating a cluster is an asynchronous operation. After the API call returns, you must wait 10 to 20 minutes for the cluster initialization to complete. During this process, you can call the DescribeClustersV1 operation to query the cluster creation status. After the cluster is created, you can call the DescribeClusterUserKubeconfig operation to obtain the cluster certificate.
   * 
   * @param request - CreateClusterNodePoolRequest
   * @returns CreateClusterNodePoolResponse
   */
  async createClusterNodePool(request: $_model.CreateClusterNodePoolRequest): Promise<$_model.CreateClusterNodePoolResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createClusterNodePoolWithOptions(request, runtime);
  }

  /**
   * Creates a pay-as-you-go or subscription data cloud disk.
   * 
   * @param request - CreateDiskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateDiskResponse
   */
  async createDiskWithOptions(request: $_model.CreateDiskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateDiskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.category)) {
      query["Category"] = request.category;
    }

    if (!$dara.isNull(request.diskName)) {
      query["DiskName"] = request.diskName;
    }

    if (!$dara.isNull(request.encrypted)) {
      query["Encrypted"] = request.encrypted;
    }

    if (!$dara.isNull(request.ensRegionId)) {
      query["EnsRegionId"] = request.ensRegionId;
    }

    if (!$dara.isNull(request.instanceBillingCycle)) {
      query["InstanceBillingCycle"] = request.instanceBillingCycle;
    }

    if (!$dara.isNull(request.instanceChargeType)) {
      query["InstanceChargeType"] = request.instanceChargeType;
    }

    if (!$dara.isNull(request.KMSKeyId)) {
      query["KMSKeyId"] = request.KMSKeyId;
    }

    if (!$dara.isNull(request.size)) {
      query["Size"] = request.size;
    }

    if (!$dara.isNull(request.snapshotId)) {
      query["SnapshotId"] = request.snapshotId;
    }

    if (!$dara.isNull(request.tag)) {
      query["Tag"] = request.tag;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateDisk",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateDiskResponse>(await this.callApi(params, req, runtime), new $_model.CreateDiskResponse({}));
  }

  /**
   * Creates a pay-as-you-go or subscription data cloud disk.
   * 
   * @param request - CreateDiskRequest
   * @returns CreateDiskResponse
   */
  async createDisk(request: $_model.CreateDiskRequest): Promise<$_model.CreateDiskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createDiskWithOptions(request, runtime);
  }

  /**
   * Creates an elastic IP address (EIP) by calling the CreateEipInstance operation.
   * 
   * @remarks
   * - API call frequency: 5000 calls per second.
   * - Per-user call frequency: 50 calls per second.
   * 
   * @param request - CreateEipInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateEipInstanceResponse
   */
  async createEipInstanceWithOptions(request: $_model.CreateEipInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateEipInstanceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.bandwidth)) {
      query["Bandwidth"] = request.bandwidth;
    }

    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.ensRegionId)) {
      query["EnsRegionId"] = request.ensRegionId;
    }

    if (!$dara.isNull(request.instanceChargeType)) {
      query["InstanceChargeType"] = request.instanceChargeType;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.internetChargeType)) {
      query["InternetChargeType"] = request.internetChargeType;
    }

    if (!$dara.isNull(request.ipAddress)) {
      query["IpAddress"] = request.ipAddress;
    }

    if (!$dara.isNull(request.isp)) {
      query["Isp"] = request.isp;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.tag)) {
      query["Tag"] = request.tag;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateEipInstance",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateEipInstanceResponse>(await this.callApi(params, req, runtime), new $_model.CreateEipInstanceResponse({}));
  }

  /**
   * Creates an elastic IP address (EIP) by calling the CreateEipInstance operation.
   * 
   * @remarks
   * - API call frequency: 5000 calls per second.
   * - Per-user call frequency: 50 calls per second.
   * 
   * @param request - CreateEipInstanceRequest
   * @returns CreateEipInstanceResponse
   */
  async createEipInstance(request: $_model.CreateEipInstanceRequest): Promise<$_model.CreateEipInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createEipInstanceWithOptions(request, runtime);
  }

  /**
   * Creates a custom route entry.
   * 
   * @param request - CreateEnsRouteEntryRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateEnsRouteEntryResponse
   */
  async createEnsRouteEntryWithOptions(request: $_model.CreateEnsRouteEntryRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateEnsRouteEntryResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.destinationCidrBlock)) {
      query["DestinationCidrBlock"] = request.destinationCidrBlock;
    }

    if (!$dara.isNull(request.nextHopId)) {
      query["NextHopId"] = request.nextHopId;
    }

    if (!$dara.isNull(request.nextHopType)) {
      query["NextHopType"] = request.nextHopType;
    }

    if (!$dara.isNull(request.routeEntryName)) {
      query["RouteEntryName"] = request.routeEntryName;
    }

    if (!$dara.isNull(request.routeTableId)) {
      query["RouteTableId"] = request.routeTableId;
    }

    if (!$dara.isNull(request.sourceCidrBlock)) {
      query["SourceCidrBlock"] = request.sourceCidrBlock;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateEnsRouteEntry",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateEnsRouteEntryResponse>(await this.callApi(params, req, runtime), new $_model.CreateEnsRouteEntryResponse({}));
  }

  /**
   * Creates a custom route entry.
   * 
   * @param request - CreateEnsRouteEntryRequest
   * @returns CreateEnsRouteEntryResponse
   */
  async createEnsRouteEntry(request: $_model.CreateEnsRouteEntryRequest): Promise<$_model.CreateEnsRouteEntryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createEnsRouteEntryWithOptions(request, runtime);
  }

  /**
   * 创建售卖约束
   * 
   * @param tmpReq - CreateEnsSaleControlRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateEnsSaleControlResponse
   */
  async createEnsSaleControlWithOptions(tmpReq: $_model.CreateEnsSaleControlRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateEnsSaleControlResponse> {
    tmpReq.validate();
    let request = new $_model.CreateEnsSaleControlShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.saleControls)) {
      request.saleControlsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.saleControls, "SaleControls", "json");
    }

    let query = { };
    if (!$dara.isNull(request.aliUidAccount)) {
      query["AliUidAccount"] = request.aliUidAccount;
    }

    if (!$dara.isNull(request.commodityCode)) {
      query["CommodityCode"] = request.commodityCode;
    }

    if (!$dara.isNull(request.customAccount)) {
      query["CustomAccount"] = request.customAccount;
    }

    if (!$dara.isNull(request.saleControlsShrink)) {
      query["SaleControls"] = request.saleControlsShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateEnsSaleControl",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateEnsSaleControlResponse>(await this.callApi(params, req, runtime), new $_model.CreateEnsSaleControlResponse({}));
  }

  /**
   * 创建售卖约束
   * 
   * @param request - CreateEnsSaleControlRequest
   * @returns CreateEnsSaleControlResponse
   */
  async createEnsSaleControl(request: $_model.CreateEnsSaleControlRequest): Promise<$_model.CreateEnsSaleControlResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createEnsSaleControlWithOptions(request, runtime);
  }

  /**
   * Creates an edge service.
   * 
   * @param request - CreateEnsServiceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateEnsServiceResponse
   */
  async createEnsServiceWithOptions(request: $_model.CreateEnsServiceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateEnsServiceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ensServiceId)) {
      query["EnsServiceId"] = request.ensServiceId;
    }

    if (!$dara.isNull(request.orderType)) {
      query["OrderType"] = request.orderType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateEnsService",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateEnsServiceResponse>(await this.callApi(params, req, runtime), new $_model.CreateEnsServiceResponse({}));
  }

  /**
   * Creates an edge service.
   * 
   * @param request - CreateEnsServiceRequest
   * @returns CreateEnsServiceResponse
   */
  async createEnsService(request: $_model.CreateEnsServiceRequest): Promise<$_model.CreateEnsServiceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createEnsServiceWithOptions(request, runtime);
  }

  /**
   * Creates an Edge-to-Edge network instance.
   * 
   * @param request - CreateEpnInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateEpnInstanceResponse
   */
  async createEpnInstanceWithOptions(request: $_model.CreateEpnInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateEpnInstanceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.EPNInstanceName)) {
      query["EPNInstanceName"] = request.EPNInstanceName;
    }

    if (!$dara.isNull(request.EPNInstanceType)) {
      query["EPNInstanceType"] = request.EPNInstanceType;
    }

    if (!$dara.isNull(request.internetChargeType)) {
      query["InternetChargeType"] = request.internetChargeType;
    }

    if (!$dara.isNull(request.internetMaxBandwidthOut)) {
      query["InternetMaxBandwidthOut"] = request.internetMaxBandwidthOut;
    }

    if (!$dara.isNull(request.networkingModel)) {
      query["NetworkingModel"] = request.networkingModel;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateEpnInstance",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateEpnInstanceResponse>(await this.callApi(params, req, runtime), new $_model.CreateEpnInstanceResponse({}));
  }

  /**
   * Creates an Edge-to-Edge network instance.
   * 
   * @param request - CreateEpnInstanceRequest
   * @returns CreateEpnInstanceResponse
   */
  async createEpnInstance(request: $_model.CreateEpnInstanceRequest): Promise<$_model.CreateEpnInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createEpnInstanceWithOptions(request, runtime);
  }

  /**
   * Creates a NAS file system by calling the CreateFileSystem operation.
   * 
   * @param tmpReq - CreateFileSystemRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateFileSystemResponse
   */
  async createFileSystemWithOptions(tmpReq: $_model.CreateFileSystemRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateFileSystemResponse> {
    tmpReq.validate();
    let request = new $_model.CreateFileSystemShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.orderDetails)) {
      request.orderDetailsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.orderDetails, "OrderDetails", "json");
    }

    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateFileSystem",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateFileSystemResponse>(await this.callApi(params, req, runtime), new $_model.CreateFileSystemResponse({}));
  }

  /**
   * Creates a NAS file system by calling the CreateFileSystem operation.
   * 
   * @param request - CreateFileSystemRequest
   * @returns CreateFileSystemResponse
   */
  async createFileSystem(request: $_model.CreateFileSystemRequest): Promise<$_model.CreateFileSystemResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createFileSystemWithOptions(request, runtime);
  }

  /**
   * Adds a DNAT entry by calling CreateForwardEntry.
   * 
   * @param request - CreateForwardEntryRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateForwardEntryResponse
   */
  async createForwardEntryWithOptions(request: $_model.CreateForwardEntryRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateForwardEntryResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.externalIp)) {
      query["ExternalIp"] = request.externalIp;
    }

    if (!$dara.isNull(request.externalPort)) {
      query["ExternalPort"] = request.externalPort;
    }

    if (!$dara.isNull(request.forwardEntryName)) {
      query["ForwardEntryName"] = request.forwardEntryName;
    }

    if (!$dara.isNull(request.healthCheckPort)) {
      query["HealthCheckPort"] = request.healthCheckPort;
    }

    if (!$dara.isNull(request.internalIp)) {
      query["InternalIp"] = request.internalIp;
    }

    if (!$dara.isNull(request.internalPort)) {
      query["InternalPort"] = request.internalPort;
    }

    if (!$dara.isNull(request.ipProtocol)) {
      query["IpProtocol"] = request.ipProtocol;
    }

    if (!$dara.isNull(request.natGatewayId)) {
      query["NatGatewayId"] = request.natGatewayId;
    }

    if (!$dara.isNull(request.standbyExternalIp)) {
      query["StandbyExternalIp"] = request.standbyExternalIp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateForwardEntry",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateForwardEntryResponse>(await this.callApi(params, req, runtime), new $_model.CreateForwardEntryResponse({}));
  }

  /**
   * Adds a DNAT entry by calling CreateForwardEntry.
   * 
   * @param request - CreateForwardEntryRequest
   * @returns CreateForwardEntryResponse
   */
  async createForwardEntry(request: $_model.CreateForwardEntryRequest): Promise<$_model.CreateForwardEntryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createForwardEntryWithOptions(request, runtime);
  }

  /**
   * Creates a high-availability virtual IP address (HAVIP).
   * 
   * @param request - CreateHaVipRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateHaVipResponse
   */
  async createHaVipWithOptions(request: $_model.CreateHaVipRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateHaVipResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.amount)) {
      query["Amount"] = request.amount;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.ipAddress)) {
      query["IpAddress"] = request.ipAddress;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.vSwitchId)) {
      query["VSwitchId"] = request.vSwitchId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateHaVip",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateHaVipResponse>(await this.callApi(params, req, runtime), new $_model.CreateHaVipResponse({}));
  }

  /**
   * Creates a high-availability virtual IP address (HAVIP).
   * 
   * @param request - CreateHaVipRequest
   * @returns CreateHaVipResponse
   */
  async createHaVip(request: $_model.CreateHaVipRequest): Promise<$_model.CreateHaVipResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createHaVipWithOptions(request, runtime);
  }

  /**
   * Creates an image from a specified instance.
   * 
   * @param request - CreateImageRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateImageResponse
   */
  async createImageWithOptions(request: $_model.CreateImageRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateImageResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.deleteAfterImageUpload)) {
      query["DeleteAfterImageUpload"] = request.deleteAfterImageUpload;
    }

    if (!$dara.isNull(request.imageName)) {
      query["ImageName"] = request.imageName;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.snapshotId)) {
      query["SnapshotId"] = request.snapshotId;
    }

    if (!$dara.isNull(request.targetOSSRegionId)) {
      query["TargetOSSRegionId"] = request.targetOSSRegionId;
    }

    if (!$dara.isNull(request.withDataDisks)) {
      query["WithDataDisks"] = request.withDataDisks;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateImage",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateImageResponse>(await this.callApi(params, req, runtime), new $_model.CreateImageResponse({}));
  }

  /**
   * Creates an image from a specified instance.
   * 
   * @param request - CreateImageRequest
   * @returns CreateImageResponse
   */
  async createImage(request: $_model.CreateImageRequest): Promise<$_model.CreateImageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createImageWithOptions(request, runtime);
  }

  /**
   * Creates a subscription instance. This operation can be replaced by RunInstances. No new features will be added to CreateInstance.
   * 
   * @remarks
   * - Per-user call frequency: 10 calls per second.
   * - Because instance creation is an asynchronous operation, increase the request timeout as needed. When the API returns Code=0, this only indicates that the request was successful, not that the instance was created successfully. An instance ID is returned upon a successful request. You can then query the instance by its ID to check whether the instance is created.
   * - InvalidUserData.NotInWhiteList restriction: Only accounts that are added to the relevant whitelist with purchase permissions can create instances. Otherwise, an error is returned.
   * 
   * @param request - CreateInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateInstanceResponse
   */
  async createInstanceWithOptions(request: $_model.CreateInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateInstanceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.autoRenew)) {
      query["AutoRenew"] = request.autoRenew;
    }

    if (!$dara.isNull(request.autoRenewPeriod)) {
      query["AutoRenewPeriod"] = request.autoRenewPeriod;
    }

    if (!$dara.isNull(request.ensRegionId)) {
      query["EnsRegionId"] = request.ensRegionId;
    }

    if (!$dara.isNull(request.hostName)) {
      query["HostName"] = request.hostName;
    }

    if (!$dara.isNull(request.imageId)) {
      query["ImageId"] = request.imageId;
    }

    if (!$dara.isNull(request.instanceName)) {
      query["InstanceName"] = request.instanceName;
    }

    if (!$dara.isNull(request.instanceType)) {
      query["InstanceType"] = request.instanceType;
    }

    if (!$dara.isNull(request.internetChargeType)) {
      query["InternetChargeType"] = request.internetChargeType;
    }

    if (!$dara.isNull(request.ipType)) {
      query["IpType"] = request.ipType;
    }

    if (!$dara.isNull(request.keyPairName)) {
      query["KeyPairName"] = request.keyPairName;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.password)) {
      query["Password"] = request.password;
    }

    if (!$dara.isNull(request.passwordInherit)) {
      query["PasswordInherit"] = request.passwordInherit;
    }

    if (!$dara.isNull(request.paymentType)) {
      query["PaymentType"] = request.paymentType;
    }

    if (!$dara.isNull(request.period)) {
      query["Period"] = request.period;
    }

    if (!$dara.isNull(request.privateIpAddress)) {
      query["PrivateIpAddress"] = request.privateIpAddress;
    }

    if (!$dara.isNull(request.publicIpIdentification)) {
      query["PublicIpIdentification"] = request.publicIpIdentification;
    }

    if (!$dara.isNull(request.quantity)) {
      query["Quantity"] = request.quantity;
    }

    if (!$dara.isNull(request.uniqueSuffix)) {
      query["UniqueSuffix"] = request.uniqueSuffix;
    }

    if (!$dara.isNull(request.userData)) {
      query["UserData"] = request.userData;
    }

    if (!$dara.isNull(request.vSwitchId)) {
      query["VSwitchId"] = request.vSwitchId;
    }

    if (!$dara.isNull(request.dataDisk)) {
      query["DataDisk"] = request.dataDisk;
    }

    if (!$dara.isNull(request.systemDisk)) {
      query["SystemDisk"] = request.systemDisk;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateInstance",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateInstanceResponse>(await this.callApi(params, req, runtime), new $_model.CreateInstanceResponse({}));
  }

  /**
   * Creates a subscription instance. This operation can be replaced by RunInstances. No new features will be added to CreateInstance.
   * 
   * @remarks
   * - Per-user call frequency: 10 calls per second.
   * - Because instance creation is an asynchronous operation, increase the request timeout as needed. When the API returns Code=0, this only indicates that the request was successful, not that the instance was created successfully. An instance ID is returned upon a successful request. You can then query the instance by its ID to check whether the instance is created.
   * - InvalidUserData.NotInWhiteList restriction: Only accounts that are added to the relevant whitelist with purchase permissions can create instances. Otherwise, an error is returned.
   * 
   * @param request - CreateInstanceRequest
   * @returns CreateInstanceResponse
   */
  async createInstance(request: $_model.CreateInstanceRequest): Promise<$_model.CreateInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createInstanceWithOptions(request, runtime);
  }

  /**
   * 调用CreateInstanceOpsTask来针对一个实例或实例运维组发起运维任务
   * 
   * @param tmpReq - CreateInstanceActiveOpsTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateInstanceActiveOpsTaskResponse
   */
  async createInstanceActiveOpsTaskWithOptions(tmpReq: $_model.CreateInstanceActiveOpsTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateInstanceActiveOpsTaskResponse> {
    tmpReq.validate();
    let request = new $_model.CreateInstanceActiveOpsTaskShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.instanceIds)) {
      request.instanceIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.instanceIds, "InstanceIds", "simple");
    }

    let query = { };
    if (!$dara.isNull(request.instanceIdsShrink)) {
      query["InstanceIds"] = request.instanceIdsShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateInstanceActiveOpsTask",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateInstanceActiveOpsTaskResponse>(await this.callApi(params, req, runtime), new $_model.CreateInstanceActiveOpsTaskResponse({}));
  }

  /**
   * 调用CreateInstanceOpsTask来针对一个实例或实例运维组发起运维任务
   * 
   * @param request - CreateInstanceActiveOpsTaskRequest
   * @returns CreateInstanceActiveOpsTaskResponse
   */
  async createInstanceActiveOpsTask(request: $_model.CreateInstanceActiveOpsTaskRequest): Promise<$_model.CreateInstanceActiveOpsTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createInstanceActiveOpsTaskWithOptions(request, runtime);
  }

  /**
   * Creates an SSH key pair.
   * 
   * @remarks
   * An SSH key pair consists of a public key and a private key. ENS stores the public key and returns the unencrypted private key that is PEM-encoded in the PKCS#8 format. You must securely lock away the private key.
   * 
   * @param request - CreateKeyPairRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateKeyPairResponse
   */
  async createKeyPairWithOptions(request: $_model.CreateKeyPairRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateKeyPairResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.keyPairName)) {
      query["KeyPairName"] = request.keyPairName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateKeyPair",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateKeyPairResponse>(await this.callApi(params, req, runtime), new $_model.CreateKeyPairResponse({}));
  }

  /**
   * Creates an SSH key pair.
   * 
   * @remarks
   * An SSH key pair consists of a public key and a private key. ENS stores the public key and returns the unencrypted private key that is PEM-encoded in the PKCS#8 format. You must securely lock away the private key.
   * 
   * @param request - CreateKeyPairRequest
   * @returns CreateKeyPairResponse
   */
  async createKeyPair(request: $_model.CreateKeyPairRequest): Promise<$_model.CreateKeyPairResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createKeyPairWithOptions(request, runtime);
  }

  /**
   * Creates a load balancing instance.
   * 
   * @remarks
   * - API rate limit: 100 calls per second.
   * - Rate limit per user: 5 calls per second.
   * 
   * @param request - CreateLoadBalancerRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateLoadBalancerResponse
   */
  async createLoadBalancerWithOptions(request: $_model.CreateLoadBalancerRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateLoadBalancerResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.billingCycle)) {
      query["BillingCycle"] = request.billingCycle;
    }

    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.ensRegionId)) {
      query["EnsRegionId"] = request.ensRegionId;
    }

    if (!$dara.isNull(request.loadBalancerName)) {
      query["LoadBalancerName"] = request.loadBalancerName;
    }

    if (!$dara.isNull(request.loadBalancerSpec)) {
      query["LoadBalancerSpec"] = request.loadBalancerSpec;
    }

    if (!$dara.isNull(request.loadBalancerType)) {
      query["LoadBalancerType"] = request.loadBalancerType;
    }

    if (!$dara.isNull(request.networkId)) {
      query["NetworkId"] = request.networkId;
    }

    if (!$dara.isNull(request.payType)) {
      query["PayType"] = request.payType;
    }

    if (!$dara.isNull(request.vSwitchId)) {
      query["VSwitchId"] = request.vSwitchId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateLoadBalancer",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateLoadBalancerResponse>(await this.callApi(params, req, runtime), new $_model.CreateLoadBalancerResponse({}));
  }

  /**
   * Creates a load balancing instance.
   * 
   * @remarks
   * - API rate limit: 100 calls per second.
   * - Rate limit per user: 5 calls per second.
   * 
   * @param request - CreateLoadBalancerRequest
   * @returns CreateLoadBalancerResponse
   */
  async createLoadBalancer(request: $_model.CreateLoadBalancerRequest): Promise<$_model.CreateLoadBalancerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createLoadBalancerWithOptions(request, runtime);
  }

  /**
   * Creates an HTTP listener.
   * 
   * @remarks
   * - API call rate: 100 calls per second.
   * - API call rate per user: 10 calls per second.
   * 
   * @param tmpReq - CreateLoadBalancerHTTPListenerRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateLoadBalancerHTTPListenerResponse
   */
  async createLoadBalancerHTTPListenerWithOptions(tmpReq: $_model.CreateLoadBalancerHTTPListenerRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateLoadBalancerHTTPListenerResponse> {
    tmpReq.validate();
    let request = new $_model.CreateLoadBalancerHTTPListenerShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.aclIds)) {
      request.aclIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.aclIds, "AclIds", "json");
    }

    let query = { };
    if (!$dara.isNull(request.aclIdsShrink)) {
      query["AclIds"] = request.aclIdsShrink;
    }

    if (!$dara.isNull(request.aclStatus)) {
      query["AclStatus"] = request.aclStatus;
    }

    if (!$dara.isNull(request.aclType)) {
      query["AclType"] = request.aclType;
    }

    if (!$dara.isNull(request.backendServerPort)) {
      query["BackendServerPort"] = request.backendServerPort;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.forwardPort)) {
      query["ForwardPort"] = request.forwardPort;
    }

    if (!$dara.isNull(request.healthCheck)) {
      query["HealthCheck"] = request.healthCheck;
    }

    if (!$dara.isNull(request.healthCheckConnectPort)) {
      query["HealthCheckConnectPort"] = request.healthCheckConnectPort;
    }

    if (!$dara.isNull(request.healthCheckDomain)) {
      query["HealthCheckDomain"] = request.healthCheckDomain;
    }

    if (!$dara.isNull(request.healthCheckHttpCode)) {
      query["HealthCheckHttpCode"] = request.healthCheckHttpCode;
    }

    if (!$dara.isNull(request.healthCheckInterval)) {
      query["HealthCheckInterval"] = request.healthCheckInterval;
    }

    if (!$dara.isNull(request.healthCheckMethod)) {
      query["HealthCheckMethod"] = request.healthCheckMethod;
    }

    if (!$dara.isNull(request.healthCheckTimeout)) {
      query["HealthCheckTimeout"] = request.healthCheckTimeout;
    }

    if (!$dara.isNull(request.healthCheckURI)) {
      query["HealthCheckURI"] = request.healthCheckURI;
    }

    if (!$dara.isNull(request.healthyThreshold)) {
      query["HealthyThreshold"] = request.healthyThreshold;
    }

    if (!$dara.isNull(request.idleTimeout)) {
      query["IdleTimeout"] = request.idleTimeout;
    }

    if (!$dara.isNull(request.listenerForward)) {
      query["ListenerForward"] = request.listenerForward;
    }

    if (!$dara.isNull(request.listenerPort)) {
      query["ListenerPort"] = request.listenerPort;
    }

    if (!$dara.isNull(request.loadBalancerId)) {
      query["LoadBalancerId"] = request.loadBalancerId;
    }

    if (!$dara.isNull(request.requestTimeout)) {
      query["RequestTimeout"] = request.requestTimeout;
    }

    if (!$dara.isNull(request.scheduler)) {
      query["Scheduler"] = request.scheduler;
    }

    if (!$dara.isNull(request.unhealthyThreshold)) {
      query["UnhealthyThreshold"] = request.unhealthyThreshold;
    }

    if (!$dara.isNull(request.XForwardedFor)) {
      query["XForwardedFor"] = request.XForwardedFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateLoadBalancerHTTPListener",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateLoadBalancerHTTPListenerResponse>(await this.callApi(params, req, runtime), new $_model.CreateLoadBalancerHTTPListenerResponse({}));
  }

  /**
   * Creates an HTTP listener.
   * 
   * @remarks
   * - API call rate: 100 calls per second.
   * - API call rate per user: 10 calls per second.
   * 
   * @param request - CreateLoadBalancerHTTPListenerRequest
   * @returns CreateLoadBalancerHTTPListenerResponse
   */
  async createLoadBalancerHTTPListener(request: $_model.CreateLoadBalancerHTTPListenerRequest): Promise<$_model.CreateLoadBalancerHTTPListenerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createLoadBalancerHTTPListenerWithOptions(request, runtime);
  }

  /**
   * Creates an HTTPS listener.
   * 
   * @remarks
   * - API call frequency: 100 calls per second.
   * - Call frequency per user: 10 calls per second.
   * 
   * @param tmpReq - CreateLoadBalancerHTTPSListenerRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateLoadBalancerHTTPSListenerResponse
   */
  async createLoadBalancerHTTPSListenerWithOptions(tmpReq: $_model.CreateLoadBalancerHTTPSListenerRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateLoadBalancerHTTPSListenerResponse> {
    tmpReq.validate();
    let request = new $_model.CreateLoadBalancerHTTPSListenerShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.aclIds)) {
      request.aclIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.aclIds, "AclIds", "json");
    }

    let query = { };
    if (!$dara.isNull(request.aclIdsShrink)) {
      query["AclIds"] = request.aclIdsShrink;
    }

    if (!$dara.isNull(request.aclStatus)) {
      query["AclStatus"] = request.aclStatus;
    }

    if (!$dara.isNull(request.aclType)) {
      query["AclType"] = request.aclType;
    }

    if (!$dara.isNull(request.backendServerPort)) {
      query["BackendServerPort"] = request.backendServerPort;
    }

    if (!$dara.isNull(request.cookie)) {
      query["Cookie"] = request.cookie;
    }

    if (!$dara.isNull(request.cookieTimeout)) {
      query["CookieTimeout"] = request.cookieTimeout;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.forwardPort)) {
      query["ForwardPort"] = request.forwardPort;
    }

    if (!$dara.isNull(request.healthCheck)) {
      query["HealthCheck"] = request.healthCheck;
    }

    if (!$dara.isNull(request.healthCheckConnectPort)) {
      query["HealthCheckConnectPort"] = request.healthCheckConnectPort;
    }

    if (!$dara.isNull(request.healthCheckDomain)) {
      query["HealthCheckDomain"] = request.healthCheckDomain;
    }

    if (!$dara.isNull(request.healthCheckHttpCode)) {
      query["HealthCheckHttpCode"] = request.healthCheckHttpCode;
    }

    if (!$dara.isNull(request.healthCheckInterval)) {
      query["HealthCheckInterval"] = request.healthCheckInterval;
    }

    if (!$dara.isNull(request.healthCheckMethod)) {
      query["HealthCheckMethod"] = request.healthCheckMethod;
    }

    if (!$dara.isNull(request.healthCheckTimeout)) {
      query["HealthCheckTimeout"] = request.healthCheckTimeout;
    }

    if (!$dara.isNull(request.healthCheckURI)) {
      query["HealthCheckURI"] = request.healthCheckURI;
    }

    if (!$dara.isNull(request.healthyThreshold)) {
      query["HealthyThreshold"] = request.healthyThreshold;
    }

    if (!$dara.isNull(request.idleTimeout)) {
      query["IdleTimeout"] = request.idleTimeout;
    }

    if (!$dara.isNull(request.listenerForward)) {
      query["ListenerForward"] = request.listenerForward;
    }

    if (!$dara.isNull(request.listenerPort)) {
      query["ListenerPort"] = request.listenerPort;
    }

    if (!$dara.isNull(request.loadBalancerId)) {
      query["LoadBalancerId"] = request.loadBalancerId;
    }

    if (!$dara.isNull(request.requestTimeout)) {
      query["RequestTimeout"] = request.requestTimeout;
    }

    if (!$dara.isNull(request.scheduler)) {
      query["Scheduler"] = request.scheduler;
    }

    if (!$dara.isNull(request.serverCertificateId)) {
      query["ServerCertificateId"] = request.serverCertificateId;
    }

    if (!$dara.isNull(request.stickySessionType)) {
      query["StickySessionType"] = request.stickySessionType;
    }

    if (!$dara.isNull(request.unhealthyThreshold)) {
      query["UnhealthyThreshold"] = request.unhealthyThreshold;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateLoadBalancerHTTPSListener",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateLoadBalancerHTTPSListenerResponse>(await this.callApi(params, req, runtime), new $_model.CreateLoadBalancerHTTPSListenerResponse({}));
  }

  /**
   * Creates an HTTPS listener.
   * 
   * @remarks
   * - API call frequency: 100 calls per second.
   * - Call frequency per user: 10 calls per second.
   * 
   * @param request - CreateLoadBalancerHTTPSListenerRequest
   * @returns CreateLoadBalancerHTTPSListenerResponse
   */
  async createLoadBalancerHTTPSListener(request: $_model.CreateLoadBalancerHTTPSListenerRequest): Promise<$_model.CreateLoadBalancerHTTPSListenerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createLoadBalancerHTTPSListenerWithOptions(request, runtime);
  }

  /**
   * Creates a TCP listener.
   * 
   * @remarks
   * - API call rate: 100 calls per second.
   * - Call rate per user: 10 calls per second.
   * 
   * @param tmpReq - CreateLoadBalancerTCPListenerRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateLoadBalancerTCPListenerResponse
   */
  async createLoadBalancerTCPListenerWithOptions(tmpReq: $_model.CreateLoadBalancerTCPListenerRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateLoadBalancerTCPListenerResponse> {
    tmpReq.validate();
    let request = new $_model.CreateLoadBalancerTCPListenerShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.aclIds)) {
      request.aclIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.aclIds, "AclIds", "json");
    }

    let query = { };
    if (!$dara.isNull(request.aclIdsShrink)) {
      query["AclIds"] = request.aclIdsShrink;
    }

    if (!$dara.isNull(request.aclStatus)) {
      query["AclStatus"] = request.aclStatus;
    }

    if (!$dara.isNull(request.aclType)) {
      query["AclType"] = request.aclType;
    }

    if (!$dara.isNull(request.backendServerPort)) {
      query["BackendServerPort"] = request.backendServerPort;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.eipTransmit)) {
      query["EipTransmit"] = request.eipTransmit;
    }

    if (!$dara.isNull(request.establishedTimeout)) {
      query["EstablishedTimeout"] = request.establishedTimeout;
    }

    if (!$dara.isNull(request.healthCheckConnectPort)) {
      query["HealthCheckConnectPort"] = request.healthCheckConnectPort;
    }

    if (!$dara.isNull(request.healthCheckConnectTimeout)) {
      query["HealthCheckConnectTimeout"] = request.healthCheckConnectTimeout;
    }

    if (!$dara.isNull(request.healthCheckDomain)) {
      query["HealthCheckDomain"] = request.healthCheckDomain;
    }

    if (!$dara.isNull(request.healthCheckHttpCode)) {
      query["HealthCheckHttpCode"] = request.healthCheckHttpCode;
    }

    if (!$dara.isNull(request.healthCheckInterval)) {
      query["HealthCheckInterval"] = request.healthCheckInterval;
    }

    if (!$dara.isNull(request.healthCheckType)) {
      query["HealthCheckType"] = request.healthCheckType;
    }

    if (!$dara.isNull(request.healthCheckURI)) {
      query["HealthCheckURI"] = request.healthCheckURI;
    }

    if (!$dara.isNull(request.healthyThreshold)) {
      query["HealthyThreshold"] = request.healthyThreshold;
    }

    if (!$dara.isNull(request.listenerPort)) {
      query["ListenerPort"] = request.listenerPort;
    }

    if (!$dara.isNull(request.loadBalancerId)) {
      query["LoadBalancerId"] = request.loadBalancerId;
    }

    if (!$dara.isNull(request.persistenceTimeout)) {
      query["PersistenceTimeout"] = request.persistenceTimeout;
    }

    if (!$dara.isNull(request.scheduler)) {
      query["Scheduler"] = request.scheduler;
    }

    if (!$dara.isNull(request.unhealthyThreshold)) {
      query["UnhealthyThreshold"] = request.unhealthyThreshold;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateLoadBalancerTCPListener",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateLoadBalancerTCPListenerResponse>(await this.callApi(params, req, runtime), new $_model.CreateLoadBalancerTCPListenerResponse({}));
  }

  /**
   * Creates a TCP listener.
   * 
   * @remarks
   * - API call rate: 100 calls per second.
   * - Call rate per user: 10 calls per second.
   * 
   * @param request - CreateLoadBalancerTCPListenerRequest
   * @returns CreateLoadBalancerTCPListenerResponse
   */
  async createLoadBalancerTCPListener(request: $_model.CreateLoadBalancerTCPListenerRequest): Promise<$_model.CreateLoadBalancerTCPListenerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createLoadBalancerTCPListenerWithOptions(request, runtime);
  }

  /**
   * To create a UDP listener, call `CreateLoadBalancerUDPListener`.
   * 
   * @remarks
   * - API call rate: 100 calls per second.
   * - Per-user call rate: 10 calls per second.
   * 
   * @param tmpReq - CreateLoadBalancerUDPListenerRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateLoadBalancerUDPListenerResponse
   */
  async createLoadBalancerUDPListenerWithOptions(tmpReq: $_model.CreateLoadBalancerUDPListenerRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateLoadBalancerUDPListenerResponse> {
    tmpReq.validate();
    let request = new $_model.CreateLoadBalancerUDPListenerShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.aclIds)) {
      request.aclIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.aclIds, "AclIds", "json");
    }

    let query = { };
    if (!$dara.isNull(request.aclIdsShrink)) {
      query["AclIds"] = request.aclIdsShrink;
    }

    if (!$dara.isNull(request.aclStatus)) {
      query["AclStatus"] = request.aclStatus;
    }

    if (!$dara.isNull(request.aclType)) {
      query["AclType"] = request.aclType;
    }

    if (!$dara.isNull(request.backendServerPort)) {
      query["BackendServerPort"] = request.backendServerPort;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.eipTransmit)) {
      query["EipTransmit"] = request.eipTransmit;
    }

    if (!$dara.isNull(request.establishedTimeout)) {
      query["EstablishedTimeout"] = request.establishedTimeout;
    }

    if (!$dara.isNull(request.healthCheckConnectPort)) {
      query["HealthCheckConnectPort"] = request.healthCheckConnectPort;
    }

    if (!$dara.isNull(request.healthCheckConnectTimeout)) {
      query["HealthCheckConnectTimeout"] = request.healthCheckConnectTimeout;
    }

    if (!$dara.isNull(request.healthCheckExp)) {
      query["HealthCheckExp"] = request.healthCheckExp;
    }

    if (!$dara.isNull(request.healthCheckInterval)) {
      query["HealthCheckInterval"] = request.healthCheckInterval;
    }

    if (!$dara.isNull(request.healthCheckReq)) {
      query["HealthCheckReq"] = request.healthCheckReq;
    }

    if (!$dara.isNull(request.healthyThreshold)) {
      query["HealthyThreshold"] = request.healthyThreshold;
    }

    if (!$dara.isNull(request.listenerPort)) {
      query["ListenerPort"] = request.listenerPort;
    }

    if (!$dara.isNull(request.loadBalancerId)) {
      query["LoadBalancerId"] = request.loadBalancerId;
    }

    if (!$dara.isNull(request.scheduler)) {
      query["Scheduler"] = request.scheduler;
    }

    if (!$dara.isNull(request.unhealthyThreshold)) {
      query["UnhealthyThreshold"] = request.unhealthyThreshold;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateLoadBalancerUDPListener",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateLoadBalancerUDPListenerResponse>(await this.callApi(params, req, runtime), new $_model.CreateLoadBalancerUDPListenerResponse({}));
  }

  /**
   * To create a UDP listener, call `CreateLoadBalancerUDPListener`.
   * 
   * @remarks
   * - API call rate: 100 calls per second.
   * - Per-user call rate: 10 calls per second.
   * 
   * @param request - CreateLoadBalancerUDPListenerRequest
   * @returns CreateLoadBalancerUDPListenerResponse
   */
  async createLoadBalancerUDPListener(request: $_model.CreateLoadBalancerUDPListenerRequest): Promise<$_model.CreateLoadBalancerUDPListenerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createLoadBalancerUDPListenerWithOptions(request, runtime);
  }

  /**
   * Creates a mount target.
   * 
   * @remarks
   * ## [](#)Precautions
   * After you call this operation, a mount target is not immediately created. Therefore, we recommend that you call the DescribeMountTargets operation to query the status of the mount target. If the mount target is in the Active state, you can then mount the file system. Otherwise, the file system may fail to be mounted.
   * 
   * @param request - CreateMountTargetRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateMountTargetResponse
   */
  async createMountTargetWithOptions(request: $_model.CreateMountTargetRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateMountTargetResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ensRegionId)) {
      query["EnsRegionId"] = request.ensRegionId;
    }

    if (!$dara.isNull(request.fileSystemId)) {
      query["FileSystemId"] = request.fileSystemId;
    }

    if (!$dara.isNull(request.mountTargetName)) {
      query["MountTargetName"] = request.mountTargetName;
    }

    if (!$dara.isNull(request.netWorkId)) {
      query["NetWorkId"] = request.netWorkId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateMountTarget",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateMountTargetResponse>(await this.callApi(params, req, runtime), new $_model.CreateMountTargetResponse({}));
  }

  /**
   * Creates a mount target.
   * 
   * @remarks
   * ## [](#)Precautions
   * After you call this operation, a mount target is not immediately created. Therefore, we recommend that you call the DescribeMountTargets operation to query the status of the mount target. If the mount target is in the Active state, you can then mount the file system. Otherwise, the file system may fail to be mounted.
   * 
   * @param request - CreateMountTargetRequest
   * @returns CreateMountTargetResponse
   */
  async createMountTarget(request: $_model.CreateMountTargetRequest): Promise<$_model.CreateMountTargetResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createMountTargetWithOptions(request, runtime);
  }

  /**
   * Creates a NAT gateway.
   * 
   * @param request - CreateNatGatewayRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateNatGatewayResponse
   */
  async createNatGatewayWithOptions(request: $_model.CreateNatGatewayRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateNatGatewayResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ensRegionId)) {
      query["EnsRegionId"] = request.ensRegionId;
    }

    if (!$dara.isNull(request.instanceBillingCycle)) {
      query["InstanceBillingCycle"] = request.instanceBillingCycle;
    }

    if (!$dara.isNull(request.instanceType)) {
      query["InstanceType"] = request.instanceType;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.networkId)) {
      query["NetworkId"] = request.networkId;
    }

    if (!$dara.isNull(request.tag)) {
      query["Tag"] = request.tag;
    }

    if (!$dara.isNull(request.vSwitchId)) {
      query["VSwitchId"] = request.vSwitchId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateNatGateway",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateNatGatewayResponse>(await this.callApi(params, req, runtime), new $_model.CreateNatGatewayResponse({}));
  }

  /**
   * Creates a NAT gateway.
   * 
   * @param request - CreateNatGatewayRequest
   * @returns CreateNatGatewayResponse
   */
  async createNatGateway(request: $_model.CreateNatGatewayRequest): Promise<$_model.CreateNatGatewayResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createNatGatewayWithOptions(request, runtime);
  }

  /**
   * Creates a VPC.
   * 
   * @remarks
   * - API rate limit: 100 calls per second.
   * - Rate limit per user: 5 calls per second.
   * 
   * @param request - CreateNetworkRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateNetworkResponse
   */
  async createNetworkWithOptions(request: $_model.CreateNetworkRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateNetworkResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.cidrBlock)) {
      query["CidrBlock"] = request.cidrBlock;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.enableIpv6)) {
      query["EnableIpv6"] = request.enableIpv6;
    }

    if (!$dara.isNull(request.ensRegionId)) {
      query["EnsRegionId"] = request.ensRegionId;
    }

    if (!$dara.isNull(request.ipv6Isp)) {
      query["Ipv6Isp"] = request.ipv6Isp;
    }

    if (!$dara.isNull(request.networkName)) {
      query["NetworkName"] = request.networkName;
    }

    if (!$dara.isNull(request.tag)) {
      query["Tag"] = request.tag;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateNetwork",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateNetworkResponse>(await this.callApi(params, req, runtime), new $_model.CreateNetworkResponse({}));
  }

  /**
   * Creates a VPC.
   * 
   * @remarks
   * - API rate limit: 100 calls per second.
   * - Rate limit per user: 5 calls per second.
   * 
   * @param request - CreateNetworkRequest
   * @returns CreateNetworkResponse
   */
  async createNetwork(request: $_model.CreateNetworkRequest): Promise<$_model.CreateNetworkResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createNetworkWithOptions(request, runtime);
  }

  /**
   * Creates a network access control list (ACL).
   * 
   * @param request - CreateNetworkAclRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateNetworkAclResponse
   */
  async createNetworkAclWithOptions(request: $_model.CreateNetworkAclRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateNetworkAclResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.networkAclName)) {
      query["NetworkAclName"] = request.networkAclName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateNetworkAcl",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateNetworkAclResponse>(await this.callApi(params, req, runtime), new $_model.CreateNetworkAclResponse({}));
  }

  /**
   * Creates a network access control list (ACL).
   * 
   * @param request - CreateNetworkAclRequest
   * @returns CreateNetworkAclResponse
   */
  async createNetworkAcl(request: $_model.CreateNetworkAclRequest): Promise<$_model.CreateNetworkAclResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createNetworkAclWithOptions(request, runtime);
  }

  /**
   * You can invoke the CreateNetworkAclEntry API to create a network ACL rule.
   * 
   * @param request - CreateNetworkAclEntryRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateNetworkAclEntryResponse
   */
  async createNetworkAclEntryWithOptions(request: $_model.CreateNetworkAclEntryRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateNetworkAclEntryResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.cidrBlock)) {
      query["CidrBlock"] = request.cidrBlock;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.destinationCidrBlock)) {
      query["DestinationCidrBlock"] = request.destinationCidrBlock;
    }

    if (!$dara.isNull(request.direction)) {
      query["Direction"] = request.direction;
    }

    if (!$dara.isNull(request.networkAclEntryName)) {
      query["NetworkAclEntryName"] = request.networkAclEntryName;
    }

    if (!$dara.isNull(request.networkAclId)) {
      query["NetworkAclId"] = request.networkAclId;
    }

    if (!$dara.isNull(request.policy)) {
      query["Policy"] = request.policy;
    }

    if (!$dara.isNull(request.portRange)) {
      query["PortRange"] = request.portRange;
    }

    if (!$dara.isNull(request.priority)) {
      query["Priority"] = request.priority;
    }

    if (!$dara.isNull(request.protocol)) {
      query["Protocol"] = request.protocol;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateNetworkAclEntry",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateNetworkAclEntryResponse>(await this.callApi(params, req, runtime), new $_model.CreateNetworkAclEntryResponse({}));
  }

  /**
   * You can invoke the CreateNetworkAclEntry API to create a network ACL rule.
   * 
   * @param request - CreateNetworkAclEntryRequest
   * @returns CreateNetworkAclEntryResponse
   */
  async createNetworkAclEntry(request: $_model.CreateNetworkAclEntryRequest): Promise<$_model.CreateNetworkAclEntryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createNetworkAclEntryWithOptions(request, runtime);
  }

  /**
   * Create an Elastic Network Interface (ENI).
   * 
   * @param tmpReq - CreateNetworkInterfaceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateNetworkInterfaceResponse
   */
  async createNetworkInterfaceWithOptions(tmpReq: $_model.CreateNetworkInterfaceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateNetworkInterfaceResponse> {
    tmpReq.validate();
    let request = new $_model.CreateNetworkInterfaceShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.securityGroupIds)) {
      request.securityGroupIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.securityGroupIds, "SecurityGroupIds", "json");
    }

    let query = { };
    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.securityGroupIdsShrink)) {
      query["SecurityGroupIds"] = request.securityGroupIdsShrink;
    }

    if (!$dara.isNull(request.vSwitchId)) {
      query["VSwitchId"] = request.vSwitchId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateNetworkInterface",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateNetworkInterfaceResponse>(await this.callApi(params, req, runtime), new $_model.CreateNetworkInterfaceResponse({}));
  }

  /**
   * Create an Elastic Network Interface (ENI).
   * 
   * @param request - CreateNetworkInterfaceRequest
   * @returns CreateNetworkInterfaceResponse
   */
  async createNetworkInterface(request: $_model.CreateNetworkInterfaceRequest): Promise<$_model.CreateNetworkInterfaceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createNetworkInterfaceWithOptions(request, runtime);
  }

  /**
   * Creates an SDG on an AIC instance.
   * 
   * @remarks
   * A Data Sharing Group (SDG) can be regarded as an image of a data partition on a virtual device. You can save a data partition of a virtual device as an SDG. A created SDG can be used for deployment to the data partitions of other virtual devices to enable fast data distribution and application. The workflow for SDG-related operations is as follows:
   * - Call the [CreateSDG](~~CreateSDG~~) operation to create an SDG. The SDG is bound to AIC instance A (InstanceId). After the SDG is created, an empty cloud disk (also known as the original cloud disk) is mounted to instance A (InstanceId) for SDG creation.
   * - Perform required operations on AIC instance A (InstanceId), such as installing applications and distributing files.
   * - Call the [SaveSDG](~~SaveSDG~~) operation to save the data cloud disk on AIC instance A as SDG A.
   * - Call the [DeploySDG](~~DeploySDG~~) operation to deploy SDG A to another AIC instance B. This process is executed asynchronously. You can call the [DescribeARMServerInstances](~~DescribeARMServerInstances~~) operation to query the status of AIC instance B. When the status changes back to success, AIC instance B is available, and the applications on AIC instance B are identical to those on AIC instance A.
   * **Before you begin**
   * - Before you call this operation, the AIC instance must be in the **success** state. You can call the [DescribeARMServerInstances](~~DescribeARMServerInstances~~) operation and check the AICInstances[].State field to confirm the status.
   * - It usually takes 30 to 60 minutes to create an ARM server. Wait until the State changes from **creating** to **success** before you call this operation.
   * 
   * @param request - CreateSDGRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateSDGResponse
   */
  async createSDGWithOptions(request: $_model.CreateSDGRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateSDGResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateSDG",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateSDGResponse>(await this.callApi(params, req, runtime), new $_model.CreateSDGResponse({}));
  }

  /**
   * Creates an SDG on an AIC instance.
   * 
   * @remarks
   * A Data Sharing Group (SDG) can be regarded as an image of a data partition on a virtual device. You can save a data partition of a virtual device as an SDG. A created SDG can be used for deployment to the data partitions of other virtual devices to enable fast data distribution and application. The workflow for SDG-related operations is as follows:
   * - Call the [CreateSDG](~~CreateSDG~~) operation to create an SDG. The SDG is bound to AIC instance A (InstanceId). After the SDG is created, an empty cloud disk (also known as the original cloud disk) is mounted to instance A (InstanceId) for SDG creation.
   * - Perform required operations on AIC instance A (InstanceId), such as installing applications and distributing files.
   * - Call the [SaveSDG](~~SaveSDG~~) operation to save the data cloud disk on AIC instance A as SDG A.
   * - Call the [DeploySDG](~~DeploySDG~~) operation to deploy SDG A to another AIC instance B. This process is executed asynchronously. You can call the [DescribeARMServerInstances](~~DescribeARMServerInstances~~) operation to query the status of AIC instance B. When the status changes back to success, AIC instance B is available, and the applications on AIC instance B are identical to those on AIC instance A.
   * **Before you begin**
   * - Before you call this operation, the AIC instance must be in the **success** state. You can call the [DescribeARMServerInstances](~~DescribeARMServerInstances~~) operation and check the AICInstances[].State field to confirm the status.
   * - It usually takes 30 to 60 minutes to create an ARM server. Wait until the State changes from **creating** to **success** before you call this operation.
   * 
   * @param request - CreateSDGRequest
   * @returns CreateSDGResponse
   */
  async createSDG(request: $_model.CreateSDGRequest): Promise<$_model.CreateSDGResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createSDGWithOptions(request, runtime);
  }

  /**
   * Creates a security group.
   * 
   * @param tmpReq - CreateSecurityGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateSecurityGroupResponse
   */
  async createSecurityGroupWithOptions(tmpReq: $_model.CreateSecurityGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateSecurityGroupResponse> {
    tmpReq.validate();
    let request = new $_model.CreateSecurityGroupShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.permissions)) {
      request.permissionsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.permissions, "Permissions", "json");
    }

    let query = { };
    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.permissionsShrink)) {
      query["Permissions"] = request.permissionsShrink;
    }

    if (!$dara.isNull(request.securityGroupName)) {
      query["SecurityGroupName"] = request.securityGroupName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateSecurityGroup",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateSecurityGroupResponse>(await this.callApi(params, req, runtime), new $_model.CreateSecurityGroupResponse({}));
  }

  /**
   * Creates a security group.
   * 
   * @param request - CreateSecurityGroupRequest
   * @returns CreateSecurityGroupResponse
   */
  async createSecurityGroup(request: $_model.CreateSecurityGroupRequest): Promise<$_model.CreateSecurityGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createSecurityGroupWithOptions(request, runtime);
  }

  /**
   * Creates a security group rule for Edge Node Service (ENS).
   * 
   * @param tmpReq - CreateSecurityGroupPermissionsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateSecurityGroupPermissionsResponse
   */
  async createSecurityGroupPermissionsWithOptions(tmpReq: $_model.CreateSecurityGroupPermissionsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateSecurityGroupPermissionsResponse> {
    tmpReq.validate();
    let request = new $_model.CreateSecurityGroupPermissionsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.permissions)) {
      request.permissionsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.permissions, "Permissions", "json");
    }

    let query = { };
    if (!$dara.isNull(request.permissionsShrink)) {
      query["Permissions"] = request.permissionsShrink;
    }

    if (!$dara.isNull(request.securityGroupId)) {
      query["SecurityGroupId"] = request.securityGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateSecurityGroupPermissions",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateSecurityGroupPermissionsResponse>(await this.callApi(params, req, runtime), new $_model.CreateSecurityGroupPermissionsResponse({}));
  }

  /**
   * Creates a security group rule for Edge Node Service (ENS).
   * 
   * @param request - CreateSecurityGroupPermissionsRequest
   * @returns CreateSecurityGroupPermissionsResponse
   */
  async createSecurityGroupPermissions(request: $_model.CreateSecurityGroupPermissionsRequest): Promise<$_model.CreateSecurityGroupPermissionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createSecurityGroupPermissionsWithOptions(request, runtime);
  }

  /**
   * Creates a snapshot by calling CreateSnapshot.
   * 
   * @param request - CreateSnapshotRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateSnapshotResponse
   */
  async createSnapshotWithOptions(request: $_model.CreateSnapshotRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateSnapshotResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.diskId)) {
      query["DiskId"] = request.diskId;
    }

    if (!$dara.isNull(request.ensRegionId)) {
      query["EnsRegionId"] = request.ensRegionId;
    }

    if (!$dara.isNull(request.instanceBillingCycle)) {
      query["InstanceBillingCycle"] = request.instanceBillingCycle;
    }

    if (!$dara.isNull(request.snapshotName)) {
      query["SnapshotName"] = request.snapshotName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateSnapshot",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateSnapshotResponse>(await this.callApi(params, req, runtime), new $_model.CreateSnapshotResponse({}));
  }

  /**
   * Creates a snapshot by calling CreateSnapshot.
   * 
   * @param request - CreateSnapshotRequest
   * @returns CreateSnapshotResponse
   */
  async createSnapshot(request: $_model.CreateSnapshotRequest): Promise<$_model.CreateSnapshotResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createSnapshotWithOptions(request, runtime);
  }

  /**
   * Adds a source network address translation (SNAT) entry to a specified SNAT table.
   * 
   * @param request - CreateSnatEntryRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateSnatEntryResponse
   */
  async createSnatEntryWithOptions(request: $_model.CreateSnatEntryRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateSnatEntryResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.eipAffinity)) {
      query["EipAffinity"] = request.eipAffinity;
    }

    if (!$dara.isNull(request.idleTimeout)) {
      query["IdleTimeout"] = request.idleTimeout;
    }

    if (!$dara.isNull(request.ispAffinity)) {
      query["IspAffinity"] = request.ispAffinity;
    }

    if (!$dara.isNull(request.natGatewayId)) {
      query["NatGatewayId"] = request.natGatewayId;
    }

    if (!$dara.isNull(request.snatEntryName)) {
      query["SnatEntryName"] = request.snatEntryName;
    }

    if (!$dara.isNull(request.snatIp)) {
      query["SnatIp"] = request.snatIp;
    }

    if (!$dara.isNull(request.sourceCIDR)) {
      query["SourceCIDR"] = request.sourceCIDR;
    }

    if (!$dara.isNull(request.sourceNetworkId)) {
      query["SourceNetworkId"] = request.sourceNetworkId;
    }

    if (!$dara.isNull(request.sourceVSwitchId)) {
      query["SourceVSwitchId"] = request.sourceVSwitchId;
    }

    if (!$dara.isNull(request.standbySnatIp)) {
      query["StandbySnatIp"] = request.standbySnatIp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateSnatEntry",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateSnatEntryResponse>(await this.callApi(params, req, runtime), new $_model.CreateSnatEntryResponse({}));
  }

  /**
   * Adds a source network address translation (SNAT) entry to a specified SNAT table.
   * 
   * @param request - CreateSnatEntryRequest
   * @returns CreateSnatEntryResponse
   */
  async createSnatEntry(request: $_model.CreateSnatEntryRequest): Promise<$_model.CreateSnatEntryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createSnatEntryWithOptions(request, runtime);
  }

  /**
   * Creates a storage gateway.
   * 
   * @param tmpReq - CreateStorageGatewayRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateStorageGatewayResponse
   */
  async createStorageGatewayWithOptions(tmpReq: $_model.CreateStorageGatewayRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateStorageGatewayResponse> {
    tmpReq.validate();
    let request = new $_model.CreateStorageGatewayShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.orderDetails)) {
      request.orderDetailsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.orderDetails, "OrderDetails", "json");
    }

    let query = { };
    if (!$dara.isNull(request.orderDetailsShrink)) {
      query["OrderDetails"] = request.orderDetailsShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateStorageGateway",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateStorageGatewayResponse>(await this.callApi(params, req, runtime), new $_model.CreateStorageGatewayResponse({}));
  }

  /**
   * Creates a storage gateway.
   * 
   * @param request - CreateStorageGatewayRequest
   * @returns CreateStorageGatewayResponse
   */
  async createStorageGateway(request: $_model.CreateStorageGatewayRequest): Promise<$_model.CreateStorageGatewayResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createStorageGatewayWithOptions(request, runtime);
  }

  /**
   * Creates a storage volume.
   * 
   * @remarks
   * ## 前提条件
   * 1. 先调用 CreateStorageGateway 创建存储网关，并轮询 DescribeStorageGateway 等待网关状态变为 available。
   * 2. 通过 DescribeDisks 获取 Portable=true 且 Status=Available 的云盘，作为 StorageId。
   * 3. 通过 DescribeNetworks 获取网络。
   * 4. 存储网关、云盘与网络必须属于同一个 EnsRegionId；可用节点可通过 DescribeStorageGatewayAvailableResourceInfo 查询。
   * 
   * @param request - CreateStorageVolumeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateStorageVolumeResponse
   */
  async createStorageVolumeWithOptions(request: $_model.CreateStorageVolumeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateStorageVolumeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.authPassword)) {
      query["AuthPassword"] = request.authPassword;
    }

    if (!$dara.isNull(request.authProtocol)) {
      query["AuthProtocol"] = request.authProtocol;
    }

    if (!$dara.isNull(request.authUser)) {
      query["AuthUser"] = request.authUser;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.ensRegionId)) {
      query["EnsRegionId"] = request.ensRegionId;
    }

    if (!$dara.isNull(request.gatewayId)) {
      query["GatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.isAuth)) {
      query["IsAuth"] = request.isAuth;
    }

    if (!$dara.isNull(request.isEnable)) {
      query["IsEnable"] = request.isEnable;
    }

    if (!$dara.isNull(request.storageId)) {
      query["StorageId"] = request.storageId;
    }

    if (!$dara.isNull(request.volumeName)) {
      query["VolumeName"] = request.volumeName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateStorageVolume",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateStorageVolumeResponse>(await this.callApi(params, req, runtime), new $_model.CreateStorageVolumeResponse({}));
  }

  /**
   * Creates a storage volume.
   * 
   * @remarks
   * ## 前提条件
   * 1. 先调用 CreateStorageGateway 创建存储网关，并轮询 DescribeStorageGateway 等待网关状态变为 available。
   * 2. 通过 DescribeDisks 获取 Portable=true 且 Status=Available 的云盘，作为 StorageId。
   * 3. 通过 DescribeNetworks 获取网络。
   * 4. 存储网关、云盘与网络必须属于同一个 EnsRegionId；可用节点可通过 DescribeStorageGatewayAvailableResourceInfo 查询。
   * 
   * @param request - CreateStorageVolumeRequest
   * @returns CreateStorageVolumeResponse
   */
  async createStorageVolume(request: $_model.CreateStorageVolumeRequest): Promise<$_model.CreateStorageVolumeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createStorageVolumeWithOptions(request, runtime);
  }

  /**
   * Creates a vSwitch.
   * 
   * @param request - CreateVSwitchRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateVSwitchResponse
   */
  async createVSwitchWithOptions(request: $_model.CreateVSwitchRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateVSwitchResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.cidrBlock)) {
      query["CidrBlock"] = request.cidrBlock;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.ensRegionId)) {
      query["EnsRegionId"] = request.ensRegionId;
    }

    if (!$dara.isNull(request.ipv6CidrBlock)) {
      query["Ipv6CidrBlock"] = request.ipv6CidrBlock;
    }

    if (!$dara.isNull(request.networkId)) {
      query["NetworkId"] = request.networkId;
    }

    if (!$dara.isNull(request.tag)) {
      query["Tag"] = request.tag;
    }

    if (!$dara.isNull(request.vSwitchName)) {
      query["VSwitchName"] = request.vSwitchName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateVSwitch",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateVSwitchResponse>(await this.callApi(params, req, runtime), new $_model.CreateVSwitchResponse({}));
  }

  /**
   * Creates a vSwitch.
   * 
   * @param request - CreateVSwitchRequest
   * @returns CreateVSwitchResponse
   */
  async createVSwitch(request: $_model.CreateVSwitchRequest): Promise<$_model.CreateVSwitchResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createVSwitchWithOptions(request, runtime);
  }

  /**
   * Deletes a specified AIC public key. The public key can be deleted only when it is not associated with any resource.
   * 
   * @param request - DeleteAICPublicKeyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteAICPublicKeyResponse
   */
  async deleteAICPublicKeyWithOptions(request: $_model.DeleteAICPublicKeyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteAICPublicKeyResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.keyName)) {
      query["KeyName"] = request.keyName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteAICPublicKey",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteAICPublicKeyResponse>(await this.callApi(params, req, runtime), new $_model.DeleteAICPublicKeyResponse({}));
  }

  /**
   * Deletes a specified AIC public key. The public key can be deleted only when it is not associated with any resource.
   * 
   * @param request - DeleteAICPublicKeyRequest
   * @returns DeleteAICPublicKeyResponse
   */
  async deleteAICPublicKey(request: $_model.DeleteAICPublicKeyRequest): Promise<$_model.DeleteAICPublicKeyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteAICPublicKeyWithOptions(request, runtime);
  }

  /**
   * Releases all containers and resource instances related to a specific application in an asynchronous manner.
   * 
   * @param request - DeleteApplicationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteApplicationResponse
   */
  async deleteApplicationWithOptions(request: $_model.DeleteApplicationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteApplicationResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appId)) {
      query["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.timeout)) {
      query["Timeout"] = request.timeout;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteApplication",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteApplicationResponse>(await this.callApi(params, req, runtime), new $_model.DeleteApplicationResponse({}));
  }

  /**
   * Releases all containers and resource instances related to a specific application in an asynchronous manner.
   * 
   * @param request - DeleteApplicationRequest
   * @returns DeleteApplicationResponse
   */
  async deleteApplication(request: $_model.DeleteApplicationRequest): Promise<$_model.DeleteApplicationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteApplicationWithOptions(request, runtime);
  }

  /**
   * You can call the DeleteBucket operation to delete a bucket.
   * 
   * @remarks
   * - Only the Alibaba Cloud account that owns the bucket can delete it.
   * - A bucket must be empty before it can be deleted.
   * 
   * @param request - DeleteBucketRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteBucketResponse
   */
  async deleteBucketWithOptions(request: $_model.DeleteBucketRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteBucketResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.bucketName)) {
      query["BucketName"] = request.bucketName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteBucket",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteBucketResponse>(await this.callApi(params, req, runtime), new $_model.DeleteBucketResponse({}));
  }

  /**
   * You can call the DeleteBucket operation to delete a bucket.
   * 
   * @remarks
   * - Only the Alibaba Cloud account that owns the bucket can delete it.
   * - A bucket must be empty before it can be deleted.
   * 
   * @param request - DeleteBucketRequest
   * @returns DeleteBucketResponse
   */
  async deleteBucket(request: $_model.DeleteBucketRequest): Promise<$_model.DeleteBucketResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteBucketWithOptions(request, runtime);
  }

  /**
   * Deletes the lifecycle rules of a bucket.
   * 
   * @param request - DeleteBucketLifecycleRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteBucketLifecycleResponse
   */
  async deleteBucketLifecycleWithOptions(request: $_model.DeleteBucketLifecycleRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteBucketLifecycleResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.bucketName)) {
      query["BucketName"] = request.bucketName;
    }

    if (!$dara.isNull(request.ruleId)) {
      query["RuleId"] = request.ruleId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteBucketLifecycle",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteBucketLifecycleResponse>(await this.callApi(params, req, runtime), new $_model.DeleteBucketLifecycleResponse({}));
  }

  /**
   * Deletes the lifecycle rules of a bucket.
   * 
   * @param request - DeleteBucketLifecycleRequest
   * @returns DeleteBucketLifecycleResponse
   */
  async deleteBucketLifecycle(request: $_model.DeleteBucketLifecycleRequest): Promise<$_model.DeleteBucketLifecycleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteBucketLifecycleWithOptions(request, runtime);
  }

  /**
   * Deletes a cluster.
   * 
   * @remarks
   * You can specify the RetainResources parameter when you delete a cluster. The default value is false. If you set this parameter to true, the Edge Node Service (ENS) compute instances on which worker nodes run are retained.
   * When you delete a cluster, all nodes and node pools in the cluster are automatically deleted. ENS compute instances that you manually added by using scripts obtained from the DescribeAttachScript operation are retained.
   * If a node pool in the cluster is being scaled out or in, wait until the scaling process is complete before you delete the cluster.
   * 
   * @param request - DeleteClusterRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteClusterResponse
   */
  async deleteClusterWithOptions(request: $_model.DeleteClusterRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteClusterResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clusterId)) {
      query["ClusterId"] = request.clusterId;
    }

    if (!$dara.isNull(request.retainResources)) {
      query["RetainResources"] = request.retainResources;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteCluster",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteClusterResponse>(await this.callApi(params, req, runtime), new $_model.DeleteClusterResponse({}));
  }

  /**
   * Deletes a cluster.
   * 
   * @remarks
   * You can specify the RetainResources parameter when you delete a cluster. The default value is false. If you set this parameter to true, the Edge Node Service (ENS) compute instances on which worker nodes run are retained.
   * When you delete a cluster, all nodes and node pools in the cluster are automatically deleted. ENS compute instances that you manually added by using scripts obtained from the DescribeAttachScript operation are retained.
   * If a node pool in the cluster is being scaled out or in, wait until the scaling process is complete before you delete the cluster.
   * 
   * @param request - DeleteClusterRequest
   * @returns DeleteClusterResponse
   */
  async deleteCluster(request: $_model.DeleteClusterRequest): Promise<$_model.DeleteClusterResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteClusterWithOptions(request, runtime);
  }

  /**
   * Deletes an unused node pool. When a node pool is deleted, all pods on the nodes in the node pool are deleted. This may trigger rescheduling. If rescheduling fails, your services may be affected. Make sure that the cluster has sufficient resources for rescheduling.
   * 
   * @remarks
   * - Call frequency per user: 10 calls per second.
   * - Creating a cluster is an asynchronous operation. After the API call returns, wait 10 to 20 minutes for the cluster initialization to complete. During this process, you can call the DescribeClustersV1 operation to query the cluster creation status. After the cluster is created, you can call the DescribeClusterUserKubeconfig operation to obtain the cluster certificate.
   * 
   * @param request - DeleteClusterNodePoolRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteClusterNodePoolResponse
   */
  async deleteClusterNodePoolWithOptions(request: $_model.DeleteClusterNodePoolRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteClusterNodePoolResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clusterId)) {
      query["ClusterId"] = request.clusterId;
    }

    if (!$dara.isNull(request.nodepoolId)) {
      query["NodepoolId"] = request.nodepoolId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteClusterNodePool",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteClusterNodePoolResponse>(await this.callApi(params, req, runtime), new $_model.DeleteClusterNodePoolResponse({}));
  }

  /**
   * Deletes an unused node pool. When a node pool is deleted, all pods on the nodes in the node pool are deleted. This may trigger rescheduling. If rescheduling fails, your services may be affected. Make sure that the cluster has sufficient resources for rescheduling.
   * 
   * @remarks
   * - Call frequency per user: 10 calls per second.
   * - Creating a cluster is an asynchronous operation. After the API call returns, wait 10 to 20 minutes for the cluster initialization to complete. During this process, you can call the DescribeClustersV1 operation to query the cluster creation status. After the cluster is created, you can call the DescribeClusterUserKubeconfig operation to obtain the cluster certificate.
   * 
   * @param request - DeleteClusterNodePoolRequest
   * @returns DeleteClusterNodePoolResponse
   */
  async deleteClusterNodePool(request: $_model.DeleteClusterNodePoolRequest): Promise<$_model.DeleteClusterNodePoolResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteClusterNodePoolWithOptions(request, runtime);
  }

  /**
   * Removes nodes from a cluster when the nodes are no longer needed. The ReleaseNode parameter specifies whether to release the underlying Edge Node Service (ENS) compute instances. Default value: false. If the node to be removed is in the failed state, this parameter does not take effect and the corresponding compute instance is released by default. For ENS compute instances that you manually connect to the cluster by using the script obtained from the DescribeAttachScript operation, this parameter does not take effect and the corresponding compute instances are not released by default.
   * 
   * @remarks
   * If ReleaseNode is set to false, you must manually stop the kubelet process on the node before you call DeleteClusterNodes. Otherwise, the node may automatically rejoin the cluster.
   * 
   * @param tmpReq - DeleteClusterNodesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteClusterNodesResponse
   */
  async deleteClusterNodesWithOptions(tmpReq: $_model.DeleteClusterNodesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteClusterNodesResponse> {
    tmpReq.validate();
    let request = new $_model.DeleteClusterNodesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "Body", "json");
    }

    let query = { };
    if (!$dara.isNull(request.bodyShrink)) {
      query["Body"] = request.bodyShrink;
    }

    if (!$dara.isNull(request.clusterId)) {
      query["ClusterId"] = request.clusterId;
    }

    if (!$dara.isNull(request.releaseNode)) {
      query["ReleaseNode"] = request.releaseNode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteClusterNodes",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteClusterNodesResponse>(await this.callApi(params, req, runtime), new $_model.DeleteClusterNodesResponse({}));
  }

  /**
   * Removes nodes from a cluster when the nodes are no longer needed. The ReleaseNode parameter specifies whether to release the underlying Edge Node Service (ENS) compute instances. Default value: false. If the node to be removed is in the failed state, this parameter does not take effect and the corresponding compute instance is released by default. For ENS compute instances that you manually connect to the cluster by using the script obtained from the DescribeAttachScript operation, this parameter does not take effect and the corresponding compute instances are not released by default.
   * 
   * @remarks
   * If ReleaseNode is set to false, you must manually stop the kubelet process on the node before you call DeleteClusterNodes. Otherwise, the node may automatically rejoin the cluster.
   * 
   * @param request - DeleteClusterNodesRequest
   * @returns DeleteClusterNodesResponse
   */
  async deleteClusterNodes(request: $_model.DeleteClusterNodesRequest): Promise<$_model.DeleteClusterNodesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteClusterNodesWithOptions(request, runtime);
  }

  /**
   * Deletes a disk.
   * 
   * @remarks
   * When you release a disk, the disk must be in the Available state.
   * 
   * @param request - DeleteDiskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteDiskResponse
   */
  async deleteDiskWithOptions(request: $_model.DeleteDiskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteDiskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.diskId)) {
      query["DiskId"] = request.diskId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteDisk",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteDiskResponse>(await this.callApi(params, req, runtime), new $_model.DeleteDiskResponse({}));
  }

  /**
   * Deletes a disk.
   * 
   * @remarks
   * When you release a disk, the disk must be in the Available state.
   * 
   * @param request - DeleteDiskRequest
   * @returns DeleteDiskResponse
   */
  async deleteDisk(request: $_model.DeleteDiskRequest): Promise<$_model.DeleteDiskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteDiskWithOptions(request, runtime);
  }

  /**
   * Deletes a pay-as-you-go elastic IP address (EIP).
   * 
   * @param request - DeleteEipRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteEipResponse
   */
  async deleteEipWithOptions(request: $_model.DeleteEipRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteEipResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteEip",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteEipResponse>(await this.callApi(params, req, runtime), new $_model.DeleteEipResponse({}));
  }

  /**
   * Deletes a pay-as-you-go elastic IP address (EIP).
   * 
   * @param request - DeleteEipRequest
   * @returns DeleteEipResponse
   */
  async deleteEip(request: $_model.DeleteEipRequest): Promise<$_model.DeleteEipResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteEipWithOptions(request, runtime);
  }

  /**
   * Deletes a custom route entry.
   * 
   * @param request - DeleteEnsRouteEntryRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteEnsRouteEntryResponse
   */
  async deleteEnsRouteEntryWithOptions(request: $_model.DeleteEnsRouteEntryRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteEnsRouteEntryResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.routeEntryId)) {
      query["RouteEntryId"] = request.routeEntryId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteEnsRouteEntry",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteEnsRouteEntryResponse>(await this.callApi(params, req, runtime), new $_model.DeleteEnsRouteEntryResponse({}));
  }

  /**
   * Deletes a custom route entry.
   * 
   * @param request - DeleteEnsRouteEntryRequest
   * @returns DeleteEnsRouteEntryResponse
   */
  async deleteEnsRouteEntry(request: $_model.DeleteEnsRouteEntryRequest): Promise<$_model.DeleteEnsRouteEntryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteEnsRouteEntryWithOptions(request, runtime);
  }

  /**
   * 删除售卖约束的条件约束
   * 
   * @param tmpReq - DeleteEnsSaleConditionControlRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteEnsSaleConditionControlResponse
   */
  async deleteEnsSaleConditionControlWithOptions(tmpReq: $_model.DeleteEnsSaleConditionControlRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteEnsSaleConditionControlResponse> {
    tmpReq.validate();
    let request = new $_model.DeleteEnsSaleConditionControlShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.saleControls)) {
      request.saleControlsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.saleControls, "SaleControls", "json");
    }

    let query = { };
    if (!$dara.isNull(request.aliUidAccount)) {
      query["AliUidAccount"] = request.aliUidAccount;
    }

    if (!$dara.isNull(request.commodityCode)) {
      query["CommodityCode"] = request.commodityCode;
    }

    if (!$dara.isNull(request.customAccount)) {
      query["CustomAccount"] = request.customAccount;
    }

    if (!$dara.isNull(request.saleControlsShrink)) {
      query["SaleControls"] = request.saleControlsShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteEnsSaleConditionControl",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteEnsSaleConditionControlResponse>(await this.callApi(params, req, runtime), new $_model.DeleteEnsSaleConditionControlResponse({}));
  }

  /**
   * 删除售卖约束的条件约束
   * 
   * @param request - DeleteEnsSaleConditionControlRequest
   * @returns DeleteEnsSaleConditionControlResponse
   */
  async deleteEnsSaleConditionControl(request: $_model.DeleteEnsSaleConditionControlRequest): Promise<$_model.DeleteEnsSaleConditionControlResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteEnsSaleConditionControlWithOptions(request, runtime);
  }

  /**
   * 删除售卖约束基础约束
   * 
   * @param tmpReq - DeleteEnsSaleControlRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteEnsSaleControlResponse
   */
  async deleteEnsSaleControlWithOptions(tmpReq: $_model.DeleteEnsSaleControlRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteEnsSaleControlResponse> {
    tmpReq.validate();
    let request = new $_model.DeleteEnsSaleControlShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.saleControls)) {
      request.saleControlsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.saleControls, "SaleControls", "json");
    }

    let query = { };
    if (!$dara.isNull(request.aliUidAccount)) {
      query["AliUidAccount"] = request.aliUidAccount;
    }

    if (!$dara.isNull(request.commodityCode)) {
      query["CommodityCode"] = request.commodityCode;
    }

    if (!$dara.isNull(request.customAccount)) {
      query["CustomAccount"] = request.customAccount;
    }

    if (!$dara.isNull(request.saleControlsShrink)) {
      query["SaleControls"] = request.saleControlsShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteEnsSaleControl",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteEnsSaleControlResponse>(await this.callApi(params, req, runtime), new $_model.DeleteEnsSaleControlResponse({}));
  }

  /**
   * 删除售卖约束基础约束
   * 
   * @param request - DeleteEnsSaleControlRequest
   * @returns DeleteEnsSaleControlResponse
   */
  async deleteEnsSaleControl(request: $_model.DeleteEnsSaleControlRequest): Promise<$_model.DeleteEnsSaleControlResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteEnsSaleControlWithOptions(request, runtime);
  }

  /**
   * Deletes an edge private network (EPN) instance.
   * 
   * @remarks
   * You can delete an EPN instance only when the instance group information is empty.
   * 
   * @param request - DeleteEpnInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteEpnInstanceResponse
   */
  async deleteEpnInstanceWithOptions(request: $_model.DeleteEpnInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteEpnInstanceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.EPNInstanceId)) {
      query["EPNInstanceId"] = request.EPNInstanceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteEpnInstance",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteEpnInstanceResponse>(await this.callApi(params, req, runtime), new $_model.DeleteEpnInstanceResponse({}));
  }

  /**
   * Deletes an edge private network (EPN) instance.
   * 
   * @remarks
   * You can delete an EPN instance only when the instance group information is empty.
   * 
   * @param request - DeleteEpnInstanceRequest
   * @returns DeleteEpnInstanceResponse
   */
  async deleteEpnInstance(request: $_model.DeleteEpnInstanceRequest): Promise<$_model.DeleteEpnInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteEpnInstanceWithOptions(request, runtime);
  }

  /**
   * Deletes a NAS file system.
   * 
   * @remarks
   * Deletes a NAS file system. Before deletion, you must call DeleteMountTarget to delete all mount targets of the file system. After a successful DeleteMountTarget call, an eventual consistency window exists. Poll DescribeFileSystems to confirm that MountTargets is empty before you call this operation.
   * 
   * @param request - DeleteFileSystemRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteFileSystemResponse
   */
  async deleteFileSystemWithOptions(request: $_model.DeleteFileSystemRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteFileSystemResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteFileSystem",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteFileSystemResponse>(await this.callApi(params, req, runtime), new $_model.DeleteFileSystemResponse({}));
  }

  /**
   * Deletes a NAS file system.
   * 
   * @remarks
   * Deletes a NAS file system. Before deletion, you must call DeleteMountTarget to delete all mount targets of the file system. After a successful DeleteMountTarget call, an eventual consistency window exists. Poll DescribeFileSystems to confirm that MountTargets is empty before you call this operation.
   * 
   * @param request - DeleteFileSystemRequest
   * @returns DeleteFileSystemResponse
   */
  async deleteFileSystem(request: $_model.DeleteFileSystemRequest): Promise<$_model.DeleteFileSystemResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteFileSystemWithOptions(request, runtime);
  }

  /**
   * Deletes a Destination Network Address Translation (DNAT) entry from a specified DNAT table.
   * 
   * @param request - DeleteForwardEntryRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteForwardEntryResponse
   */
  async deleteForwardEntryWithOptions(request: $_model.DeleteForwardEntryRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteForwardEntryResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.forwardEntryId)) {
      query["ForwardEntryId"] = request.forwardEntryId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteForwardEntry",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteForwardEntryResponse>(await this.callApi(params, req, runtime), new $_model.DeleteForwardEntryResponse({}));
  }

  /**
   * Deletes a Destination Network Address Translation (DNAT) entry from a specified DNAT table.
   * 
   * @param request - DeleteForwardEntryRequest
   * @returns DeleteForwardEntryResponse
   */
  async deleteForwardEntry(request: $_model.DeleteForwardEntryRequest): Promise<$_model.DeleteForwardEntryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteForwardEntryWithOptions(request, runtime);
  }

  /**
   * Deletes a high-availability VIP (HAVIP).
   * 
   * @param tmpReq - DeleteHaVipsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteHaVipsResponse
   */
  async deleteHaVipsWithOptions(tmpReq: $_model.DeleteHaVipsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteHaVipsResponse> {
    tmpReq.validate();
    let request = new $_model.DeleteHaVipsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.haVipIds)) {
      request.haVipIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.haVipIds, "HaVipIds", "json");
    }

    let query = { };
    if (!$dara.isNull(request.haVipIdsShrink)) {
      query["HaVipIds"] = request.haVipIdsShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteHaVips",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteHaVipsResponse>(await this.callApi(params, req, runtime), new $_model.DeleteHaVipsResponse({}));
  }

  /**
   * Deletes a high-availability VIP (HAVIP).
   * 
   * @param request - DeleteHaVipsRequest
   * @returns DeleteHaVipsResponse
   */
  async deleteHaVips(request: $_model.DeleteHaVipsRequest): Promise<$_model.DeleteHaVipsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteHaVipsWithOptions(request, runtime);
  }

  /**
   * Deletes a custom image.
   * 
   * @param request - DeleteImageRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteImageResponse
   */
  async deleteImageWithOptions(request: $_model.DeleteImageRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteImageResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.imageId)) {
      query["ImageId"] = request.imageId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteImage",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteImageResponse>(await this.callApi(params, req, runtime), new $_model.DeleteImageResponse({}));
  }

  /**
   * Deletes a custom image.
   * 
   * @param request - DeleteImageRequest
   * @returns DeleteImageResponse
   */
  async deleteImage(request: $_model.DeleteImageRequest): Promise<$_model.DeleteImageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteImageWithOptions(request, runtime);
  }

  /**
   * Deletes SSH key pairs.
   * 
   * @remarks
   * - After you delete an SSH key pair, you can no longer query the key pair by calling the DescribeKeyPairs operation.
   * - If you delete an SSH key pair that is bound to an Edge Node Service (ENS) instance, ENS no longer stores the SSH key pair. However, you can still use the key pair to access the instance. When you call the DescribeInstance operation to query instance information, no other information but the name of the key pair (**KeyPairName**) is returned.
   * 
   * @param request - DeleteKeyPairsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteKeyPairsResponse
   */
  async deleteKeyPairsWithOptions(request: $_model.DeleteKeyPairsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteKeyPairsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.keyPairId)) {
      query["KeyPairId"] = request.keyPairId;
    }

    if (!$dara.isNull(request.keyPairName)) {
      query["KeyPairName"] = request.keyPairName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteKeyPairs",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteKeyPairsResponse>(await this.callApi(params, req, runtime), new $_model.DeleteKeyPairsResponse({}));
  }

  /**
   * Deletes SSH key pairs.
   * 
   * @remarks
   * - After you delete an SSH key pair, you can no longer query the key pair by calling the DescribeKeyPairs operation.
   * - If you delete an SSH key pair that is bound to an Edge Node Service (ENS) instance, ENS no longer stores the SSH key pair. However, you can still use the key pair to access the instance. When you call the DescribeInstance operation to query instance information, no other information but the name of the key pair (**KeyPairName**) is returned.
   * 
   * @param request - DeleteKeyPairsRequest
   * @returns DeleteKeyPairsResponse
   */
  async deleteKeyPairs(request: $_model.DeleteKeyPairsRequest): Promise<$_model.DeleteKeyPairsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteKeyPairsWithOptions(request, runtime);
  }

  /**
   * Deletes a listener.
   * 
   * @remarks
   * - up to 100 times per second per account.
   * - up to 10 times per second per user.
   * 
   * @param request - DeleteLoadBalancerListenerRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteLoadBalancerListenerResponse
   */
  async deleteLoadBalancerListenerWithOptions(request: $_model.DeleteLoadBalancerListenerRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteLoadBalancerListenerResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.listenerPort)) {
      query["ListenerPort"] = request.listenerPort;
    }

    if (!$dara.isNull(request.listenerProtocol)) {
      query["ListenerProtocol"] = request.listenerProtocol;
    }

    if (!$dara.isNull(request.loadBalancerId)) {
      query["LoadBalancerId"] = request.loadBalancerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteLoadBalancerListener",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteLoadBalancerListenerResponse>(await this.callApi(params, req, runtime), new $_model.DeleteLoadBalancerListenerResponse({}));
  }

  /**
   * Deletes a listener.
   * 
   * @remarks
   * - up to 100 times per second per account.
   * - up to 10 times per second per user.
   * 
   * @param request - DeleteLoadBalancerListenerRequest
   * @returns DeleteLoadBalancerListenerResponse
   */
  async deleteLoadBalancerListener(request: $_model.DeleteLoadBalancerListenerRequest): Promise<$_model.DeleteLoadBalancerListenerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteLoadBalancerListenerWithOptions(request, runtime);
  }

  /**
   * Deletes an existing mount target.
   * 
   * @remarks
   * A deleted mount target cannot be recovered. Proceed with caution.
   * 
   * @param request - DeleteMountTargetRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteMountTargetResponse
   */
  async deleteMountTargetWithOptions(request: $_model.DeleteMountTargetRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteMountTargetResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ensRegionId)) {
      query["EnsRegionId"] = request.ensRegionId;
    }

    if (!$dara.isNull(request.fileSystemId)) {
      query["FileSystemId"] = request.fileSystemId;
    }

    if (!$dara.isNull(request.mountTargetName)) {
      query["MountTargetName"] = request.mountTargetName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteMountTarget",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteMountTargetResponse>(await this.callApi(params, req, runtime), new $_model.DeleteMountTargetResponse({}));
  }

  /**
   * Deletes an existing mount target.
   * 
   * @remarks
   * A deleted mount target cannot be recovered. Proceed with caution.
   * 
   * @param request - DeleteMountTargetRequest
   * @returns DeleteMountTargetResponse
   */
  async deleteMountTarget(request: $_model.DeleteMountTargetRequest): Promise<$_model.DeleteMountTargetResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteMountTargetWithOptions(request, runtime);
  }

  /**
   * Deletes an Internet network address translation (NAT) gateway.
   * 
   * @param request - DeleteNatGatewayRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteNatGatewayResponse
   */
  async deleteNatGatewayWithOptions(request: $_model.DeleteNatGatewayRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteNatGatewayResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.forceDelete)) {
      query["ForceDelete"] = request.forceDelete;
    }

    if (!$dara.isNull(request.natGatewayId)) {
      query["NatGatewayId"] = request.natGatewayId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteNatGateway",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteNatGatewayResponse>(await this.callApi(params, req, runtime), new $_model.DeleteNatGatewayResponse({}));
  }

  /**
   * Deletes an Internet network address translation (NAT) gateway.
   * 
   * @param request - DeleteNatGatewayRequest
   * @returns DeleteNatGatewayResponse
   */
  async deleteNatGateway(request: $_model.DeleteNatGatewayRequest): Promise<$_model.DeleteNatGatewayResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteNatGatewayWithOptions(request, runtime);
  }

  /**
   * Deletes a virtual private cloud (VPC).
   * 
   * @param request - DeleteNetworkRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteNetworkResponse
   */
  async deleteNetworkWithOptions(request: $_model.DeleteNetworkRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteNetworkResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.networkId)) {
      query["NetworkId"] = request.networkId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteNetwork",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteNetworkResponse>(await this.callApi(params, req, runtime), new $_model.DeleteNetworkResponse({}));
  }

  /**
   * Deletes a virtual private cloud (VPC).
   * 
   * @param request - DeleteNetworkRequest
   * @returns DeleteNetworkResponse
   */
  async deleteNetwork(request: $_model.DeleteNetworkRequest): Promise<$_model.DeleteNetworkResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteNetworkWithOptions(request, runtime);
  }

  /**
   * Deletes a network ACL.
   * 
   * @param request - DeleteNetworkAclRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteNetworkAclResponse
   */
  async deleteNetworkAclWithOptions(request: $_model.DeleteNetworkAclRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteNetworkAclResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.networkAclId)) {
      query["NetworkAclId"] = request.networkAclId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteNetworkAcl",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteNetworkAclResponse>(await this.callApi(params, req, runtime), new $_model.DeleteNetworkAclResponse({}));
  }

  /**
   * Deletes a network ACL.
   * 
   * @param request - DeleteNetworkAclRequest
   * @returns DeleteNetworkAclResponse
   */
  async deleteNetworkAcl(request: $_model.DeleteNetworkAclRequest): Promise<$_model.DeleteNetworkAclResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteNetworkAclWithOptions(request, runtime);
  }

  /**
   * Invokes the DeleteNetworkAclEntry operation to delete network ACL rules.
   * 
   * @param request - DeleteNetworkAclEntryRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteNetworkAclEntryResponse
   */
  async deleteNetworkAclEntryWithOptions(request: $_model.DeleteNetworkAclEntryRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteNetworkAclEntryResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.networkAclEntryId)) {
      query["NetworkAclEntryId"] = request.networkAclEntryId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteNetworkAclEntry",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteNetworkAclEntryResponse>(await this.callApi(params, req, runtime), new $_model.DeleteNetworkAclEntryResponse({}));
  }

  /**
   * Invokes the DeleteNetworkAclEntry operation to delete network ACL rules.
   * 
   * @param request - DeleteNetworkAclEntryRequest
   * @returns DeleteNetworkAclEntryResponse
   */
  async deleteNetworkAclEntry(request: $_model.DeleteNetworkAclEntryRequest): Promise<$_model.DeleteNetworkAclEntryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteNetworkAclEntryWithOptions(request, runtime);
  }

  /**
   * Deletes one or more elastic network interface controllers (NICs).
   * 
   * @param tmpReq - DeleteNetworkInterfacesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteNetworkInterfacesResponse
   */
  async deleteNetworkInterfacesWithOptions(tmpReq: $_model.DeleteNetworkInterfacesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteNetworkInterfacesResponse> {
    tmpReq.validate();
    let request = new $_model.DeleteNetworkInterfacesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.networkInterfaceIds)) {
      request.networkInterfaceIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.networkInterfaceIds, "NetworkInterfaceIds", "json");
    }

    let query = { };
    if (!$dara.isNull(request.networkInterfaceIdsShrink)) {
      query["NetworkInterfaceIds"] = request.networkInterfaceIdsShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteNetworkInterfaces",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteNetworkInterfacesResponse>(await this.callApi(params, req, runtime), new $_model.DeleteNetworkInterfacesResponse({}));
  }

  /**
   * Deletes one or more elastic network interface controllers (NICs).
   * 
   * @param request - DeleteNetworkInterfacesRequest
   * @returns DeleteNetworkInterfacesResponse
   */
  async deleteNetworkInterfaces(request: $_model.DeleteNetworkInterfacesRequest): Promise<$_model.DeleteNetworkInterfacesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteNetworkInterfacesWithOptions(request, runtime);
  }

  /**
   * Releases a network peering connection.
   * 
   * @param request - DeleteNetworkPeerConnectionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteNetworkPeerConnectionResponse
   */
  async deleteNetworkPeerConnectionWithOptions(request: $_model.DeleteNetworkPeerConnectionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteNetworkPeerConnectionResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteNetworkPeerConnection",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteNetworkPeerConnectionResponse>(await this.callApi(params, req, runtime), new $_model.DeleteNetworkPeerConnectionResponse({}));
  }

  /**
   * Releases a network peering connection.
   * 
   * @param request - DeleteNetworkPeerConnectionRequest
   * @returns DeleteNetworkPeerConnectionResponse
   */
  async deleteNetworkPeerConnection(request: $_model.DeleteNetworkPeerConnectionRequest): Promise<$_model.DeleteNetworkPeerConnectionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteNetworkPeerConnectionWithOptions(request, runtime);
  }

  /**
   * Deletes an object.
   * 
   * @param request - DeleteObjectRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteObjectResponse
   */
  async deleteObjectWithOptions(request: $_model.DeleteObjectRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteObjectResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.bucketName)) {
      query["BucketName"] = request.bucketName;
    }

    if (!$dara.isNull(request.objectKey)) {
      query["ObjectKey"] = request.objectKey;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteObject",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteObjectResponse>(await this.callApi(params, req, runtime), new $_model.DeleteObjectResponse({}));
  }

  /**
   * Deletes an object.
   * 
   * @param request - DeleteObjectRequest
   * @returns DeleteObjectResponse
   */
  async deleteObject(request: $_model.DeleteObjectRequest): Promise<$_model.DeleteObjectResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteObjectWithOptions(request, runtime);
  }

  /**
   * Deletes an SDG.
   * 
   * @remarks
   * If all SDGs associated with the original cloud disk are deleted, the original cloud disk is automatically cleaned up.
   * 
   * @param tmpReq - DeleteSDGRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteSDGResponse
   */
  async deleteSDGWithOptions(tmpReq: $_model.DeleteSDGRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteSDGResponse> {
    tmpReq.validate();
    let request = new $_model.DeleteSDGShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.SDGId)) {
      request.SDGIdShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.SDGId, "SDGId", "json");
    }

    let query = { };
    if (!$dara.isNull(request.SDGIdShrink)) {
      query["SDGId"] = request.SDGIdShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteSDG",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteSDGResponse>(await this.callApi(params, req, runtime), new $_model.DeleteSDGResponse({}));
  }

  /**
   * Deletes an SDG.
   * 
   * @remarks
   * If all SDGs associated with the original cloud disk are deleted, the original cloud disk is automatically cleaned up.
   * 
   * @param request - DeleteSDGRequest
   * @returns DeleteSDGResponse
   */
  async deleteSDG(request: $_model.DeleteSDGRequest): Promise<$_model.DeleteSDGResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteSDGWithOptions(request, runtime);
  }

  /**
   * Deletes a security group.
   * 
   * @remarks
   * Before you delete a security group, make sure that no instances exist in the security group.
   * 
   * @param request - DeleteSecurityGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteSecurityGroupResponse
   */
  async deleteSecurityGroupWithOptions(request: $_model.DeleteSecurityGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteSecurityGroupResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.securityGroupId)) {
      query["SecurityGroupId"] = request.securityGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteSecurityGroup",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteSecurityGroupResponse>(await this.callApi(params, req, runtime), new $_model.DeleteSecurityGroupResponse({}));
  }

  /**
   * Deletes a security group.
   * 
   * @remarks
   * Before you delete a security group, make sure that no instances exist in the security group.
   * 
   * @param request - DeleteSecurityGroupRequest
   * @returns DeleteSecurityGroupResponse
   */
  async deleteSecurityGroup(request: $_model.DeleteSecurityGroupRequest): Promise<$_model.DeleteSecurityGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteSecurityGroupWithOptions(request, runtime);
  }

  /**
   * Deletes an ENS security group rule.
   * 
   * @param tmpReq - DeleteSecurityGroupPermissionsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteSecurityGroupPermissionsResponse
   */
  async deleteSecurityGroupPermissionsWithOptions(tmpReq: $_model.DeleteSecurityGroupPermissionsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteSecurityGroupPermissionsResponse> {
    tmpReq.validate();
    let request = new $_model.DeleteSecurityGroupPermissionsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.permissions)) {
      request.permissionsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.permissions, "Permissions", "json");
    }

    let query = { };
    if (!$dara.isNull(request.permissionsShrink)) {
      query["Permissions"] = request.permissionsShrink;
    }

    if (!$dara.isNull(request.securityGroupId)) {
      query["SecurityGroupId"] = request.securityGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteSecurityGroupPermissions",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteSecurityGroupPermissionsResponse>(await this.callApi(params, req, runtime), new $_model.DeleteSecurityGroupPermissionsResponse({}));
  }

  /**
   * Deletes an ENS security group rule.
   * 
   * @param request - DeleteSecurityGroupPermissionsRequest
   * @returns DeleteSecurityGroupPermissionsResponse
   */
  async deleteSecurityGroupPermissions(request: $_model.DeleteSecurityGroupPermissionsRequest): Promise<$_model.DeleteSecurityGroupPermissionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteSecurityGroupPermissionsWithOptions(request, runtime);
  }

  /**
   * Deletes a snapshot.
   * 
   * @param request - DeleteSnapshotRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteSnapshotResponse
   */
  async deleteSnapshotWithOptions(request: $_model.DeleteSnapshotRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteSnapshotResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.snapshotId)) {
      query["SnapshotId"] = request.snapshotId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteSnapshot",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteSnapshotResponse>(await this.callApi(params, req, runtime), new $_model.DeleteSnapshotResponse({}));
  }

  /**
   * Deletes a snapshot.
   * 
   * @param request - DeleteSnapshotRequest
   * @returns DeleteSnapshotResponse
   */
  async deleteSnapshot(request: $_model.DeleteSnapshotRequest): Promise<$_model.DeleteSnapshotResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteSnapshotWithOptions(request, runtime);
  }

  /**
   * Deletes a specified SNAT entry.
   * 
   * @param request - DeleteSnatEntryRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteSnatEntryResponse
   */
  async deleteSnatEntryWithOptions(request: $_model.DeleteSnatEntryRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteSnatEntryResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.snatEntryId)) {
      query["SnatEntryId"] = request.snatEntryId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteSnatEntry",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteSnatEntryResponse>(await this.callApi(params, req, runtime), new $_model.DeleteSnatEntryResponse({}));
  }

  /**
   * Deletes a specified SNAT entry.
   * 
   * @param request - DeleteSnatEntryRequest
   * @returns DeleteSnatEntryResponse
   */
  async deleteSnatEntry(request: $_model.DeleteSnatEntryRequest): Promise<$_model.DeleteSnatEntryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteSnatEntryWithOptions(request, runtime);
  }

  /**
   * Deletes a public EIP from an SNAT rule.
   * 
   * @param request - DeleteSnatIpForSnatEntryRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteSnatIpForSnatEntryResponse
   */
  async deleteSnatIpForSnatEntryWithOptions(request: $_model.DeleteSnatIpForSnatEntryRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteSnatIpForSnatEntryResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.snatEntryId)) {
      query["SnatEntryId"] = request.snatEntryId;
    }

    if (!$dara.isNull(request.snatIp)) {
      query["SnatIp"] = request.snatIp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteSnatIpForSnatEntry",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteSnatIpForSnatEntryResponse>(await this.callApi(params, req, runtime), new $_model.DeleteSnatIpForSnatEntryResponse({}));
  }

  /**
   * Deletes a public EIP from an SNAT rule.
   * 
   * @param request - DeleteSnatIpForSnatEntryRequest
   * @returns DeleteSnatIpForSnatEntryResponse
   */
  async deleteSnatIpForSnatEntry(request: $_model.DeleteSnatIpForSnatEntryRequest): Promise<$_model.DeleteSnatIpForSnatEntryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteSnatIpForSnatEntryWithOptions(request, runtime);
  }

  /**
   * Deletes a storage gateway.
   * 
   * @param request - DeleteStorageGatewayRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteStorageGatewayResponse
   */
  async deleteStorageGatewayWithOptions(request: $_model.DeleteStorageGatewayRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteStorageGatewayResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.gatewayId)) {
      query["GatewayId"] = request.gatewayId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteStorageGateway",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteStorageGatewayResponse>(await this.callApi(params, req, runtime), new $_model.DeleteStorageGatewayResponse({}));
  }

  /**
   * Deletes a storage gateway.
   * 
   * @param request - DeleteStorageGatewayRequest
   * @returns DeleteStorageGatewayResponse
   */
  async deleteStorageGateway(request: $_model.DeleteStorageGatewayRequest): Promise<$_model.DeleteStorageGatewayResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteStorageGatewayWithOptions(request, runtime);
  }

  /**
   * Deletes a storage volume.
   * 
   * @param request - DeleteStorageVolumeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteStorageVolumeResponse
   */
  async deleteStorageVolumeWithOptions(request: $_model.DeleteStorageVolumeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteStorageVolumeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.volumeId)) {
      query["VolumeId"] = request.volumeId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteStorageVolume",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteStorageVolumeResponse>(await this.callApi(params, req, runtime), new $_model.DeleteStorageVolumeResponse({}));
  }

  /**
   * Deletes a storage volume.
   * 
   * @param request - DeleteStorageVolumeRequest
   * @returns DeleteStorageVolumeResponse
   */
  async deleteStorageVolume(request: $_model.DeleteStorageVolumeRequest): Promise<$_model.DeleteStorageVolumeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteStorageVolumeWithOptions(request, runtime);
  }

  /**
   * Deletes a vSwitch.
   * 
   * @remarks
   * Before you delete a vSwitch, make sure that no instances exist in the vSwitch.
   * 
   * @param request - DeleteVSwitchRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteVSwitchResponse
   */
  async deleteVSwitchWithOptions(request: $_model.DeleteVSwitchRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteVSwitchResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.vSwitchId)) {
      query["VSwitchId"] = request.vSwitchId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteVSwitch",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteVSwitchResponse>(await this.callApi(params, req, runtime), new $_model.DeleteVSwitchResponse({}));
  }

  /**
   * Deletes a vSwitch.
   * 
   * @remarks
   * Before you delete a vSwitch, make sure that no instances exist in the vSwitch.
   * 
   * @param request - DeleteVSwitchRequest
   * @returns DeleteVSwitchResponse
   */
  async deleteVSwitch(request: $_model.DeleteVSwitchRequest): Promise<$_model.DeleteVSwitchResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteVSwitchWithOptions(request, runtime);
  }

  /**
   * Deploys an SDG to compute instances.
   * 
   * @param tmpReq - DeployInstanceSDGRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeployInstanceSDGResponse
   */
  async deployInstanceSDGWithOptions(tmpReq: $_model.DeployInstanceSDGRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeployInstanceSDGResponse> {
    tmpReq.validate();
    let request = new $_model.DeployInstanceSDGShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.instanceIds)) {
      request.instanceIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.instanceIds, "InstanceIds", "json");
    }

    let query = { };
    if (!$dara.isNull(request.deploymentType)) {
      query["DeploymentType"] = request.deploymentType;
    }

    if (!$dara.isNull(request.diskAccessProtocol)) {
      query["DiskAccessProtocol"] = request.diskAccessProtocol;
    }

    if (!$dara.isNull(request.diskType)) {
      query["DiskType"] = request.diskType;
    }

    if (!$dara.isNull(request.instanceIdsShrink)) {
      query["InstanceIds"] = request.instanceIdsShrink;
    }

    if (!$dara.isNull(request.SDGId)) {
      query["SDGId"] = request.SDGId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeployInstanceSDG",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeployInstanceSDGResponse>(await this.callApi(params, req, runtime), new $_model.DeployInstanceSDGResponse({}));
  }

  /**
   * Deploys an SDG to compute instances.
   * 
   * @param request - DeployInstanceSDGRequest
   * @returns DeployInstanceSDGResponse
   */
  async deployInstanceSDG(request: $_model.DeployInstanceSDGRequest): Promise<$_model.DeployInstanceSDGResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deployInstanceSDGWithOptions(request, runtime);
  }

  /**
   * Deploys an SDG.
   * 
   * @param tmpReq - DeploySDGRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeploySDGResponse
   */
  async deploySDGWithOptions(tmpReq: $_model.DeploySDGRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeploySDGResponse> {
    tmpReq.validate();
    let request = new $_model.DeploySDGShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.instanceIds)) {
      request.instanceIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.instanceIds, "InstanceIds", "json");
    }

    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeploySDG",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeploySDGResponse>(await this.callApi(params, req, runtime), new $_model.DeploySDGResponse({}));
  }

  /**
   * Deploys an SDG.
   * 
   * @param request - DeploySDGRequest
   * @returns DeploySDGResponse
   */
  async deploySDG(request: $_model.DeploySDGRequest): Promise<$_model.DeploySDGResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deploySDGWithOptions(request, runtime);
  }

  /**
   * Retrieves image information.
   * 
   * @param request - DescribeAICImagesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeAICImagesResponse
   */
  async describeAICImagesWithOptions(request: $_model.DescribeAICImagesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeAICImagesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.imageId)) {
      query["ImageId"] = request.imageId;
    }

    if (!$dara.isNull(request.imageType)) {
      query["ImageType"] = request.imageType;
    }

    if (!$dara.isNull(request.imageUrl)) {
      query["ImageUrl"] = request.imageUrl;
    }

    if (!$dara.isNull(request.maxDate)) {
      query["MaxDate"] = request.maxDate;
    }

    if (!$dara.isNull(request.minDate)) {
      query["MinDate"] = request.minDate;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeAICImages",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeAICImagesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeAICImagesResponse({}));
  }

  /**
   * Retrieves image information.
   * 
   * @param request - DescribeAICImagesRequest
   * @returns DescribeAICImagesResponse
   */
  async describeAICImages(request: $_model.DescribeAICImagesRequest): Promise<$_model.DescribeAICImagesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeAICImagesWithOptions(request, runtime);
  }

  /**
   * Queries the information about ARM servers and AIC instances.
   * 
   * @param tmpReq - DescribeARMServerInstancesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeARMServerInstancesResponse
   */
  async describeARMServerInstancesWithOptions(tmpReq: $_model.DescribeARMServerInstancesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeARMServerInstancesResponse> {
    tmpReq.validate();
    let request = new $_model.DescribeARMServerInstancesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.AICSpecs)) {
      request.AICSpecsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.AICSpecs, "AICSpecs", "json");
    }

    if (!$dara.isNull(tmpReq.ensRegionIds)) {
      request.ensRegionIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.ensRegionIds, "EnsRegionIds", "json");
    }

    if (!$dara.isNull(tmpReq.serverIds)) {
      request.serverIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.serverIds, "ServerIds", "json");
    }

    if (!$dara.isNull(tmpReq.serverSpecs)) {
      request.serverSpecsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.serverSpecs, "ServerSpecs", "json");
    }

    if (!$dara.isNull(tmpReq.states)) {
      request.statesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.states, "States", "json");
    }

    if (!$dara.isNull(tmpReq.tags)) {
      request.tagsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.tags, "Tags", "json");
    }

    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeARMServerInstances",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeARMServerInstancesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeARMServerInstancesResponse({}));
  }

  /**
   * Queries the information about ARM servers and AIC instances.
   * 
   * @param request - DescribeARMServerInstancesRequest
   * @returns DescribeARMServerInstancesResponse
   */
  async describeARMServerInstances(request: $_model.DescribeARMServerInstancesRequest): Promise<$_model.DescribeARMServerInstancesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeARMServerInstancesWithOptions(request, runtime);
  }

  /**
   * Queries the details of a specified add-on.
   * 
   * @remarks
   * - Rate limit per user: 100 calls per second.
   * 
   * @param request - DescribeAddonRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeAddonResponse
   */
  async describeAddonWithOptions(request: $_model.DescribeAddonRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeAddonResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.addonName)) {
      query["AddonName"] = request.addonName;
    }

    if (!$dara.isNull(request.addonVersion)) {
      query["AddonVersion"] = request.addonVersion;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeAddon",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeAddonResponse>(await this.callApi(params, req, runtime), new $_model.DescribeAddonResponse({}));
  }

  /**
   * Queries the details of a specified add-on.
   * 
   * @remarks
   * - Rate limit per user: 100 calls per second.
   * 
   * @param request - DescribeAddonRequest
   * @returns DescribeAddonResponse
   */
  async describeAddon(request: $_model.DescribeAddonRequest): Promise<$_model.DescribeAddonResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeAddonWithOptions(request, runtime);
  }

  /**
   * Queries the basic attributes, resources, and container statuses of an application.
   * 
   * @param request - DescribeApplicationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeApplicationResponse
   */
  async describeApplicationWithOptions(request: $_model.DescribeApplicationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeApplicationResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appId)) {
      query["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.appVersions)) {
      query["AppVersions"] = request.appVersions;
    }

    if (!$dara.isNull(request.level)) {
      query["Level"] = request.level;
    }

    if (!$dara.isNull(request.outDetailStatParams)) {
      query["OutDetailStatParams"] = request.outDetailStatParams;
    }

    if (!$dara.isNull(request.resourceSelector)) {
      query["ResourceSelector"] = request.resourceSelector;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeApplication",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeApplicationResponse>(await this.callApi(params, req, runtime), new $_model.DescribeApplicationResponse({}));
  }

  /**
   * Queries the basic attributes, resources, and container statuses of an application.
   * 
   * @param request - DescribeApplicationRequest
   * @returns DescribeApplicationResponse
   */
  async describeApplication(request: $_model.DescribeApplicationRequest): Promise<$_model.DescribeApplicationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeApplicationWithOptions(request, runtime);
  }

  /**
   * Queries the instance resources that can be created by calling DescribeAvailableResource.
   * 
   * @remarks
   * Queries available resources. A successful business response is indicated by Code=0 in the response body. Do not confuse the business code in the response body with the HTTP status code.
   * 
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeAvailableResourceResponse
   */
  async describeAvailableResourceWithOptions(runtime: $dara.RuntimeOptions): Promise<$_model.DescribeAvailableResourceResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "DescribeAvailableResource",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeAvailableResourceResponse>(await this.callApi(params, req, runtime), new $_model.DescribeAvailableResourceResponse({}));
  }

  /**
   * Queries the instance resources that can be created by calling DescribeAvailableResource.
   * 
   * @remarks
   * Queries available resources. A successful business response is indicated by Code=0 in the response body. Do not confuse the business code in the response body with the HTTP status code.
   * @returns DescribeAvailableResourceResponse
   */
  async describeAvailableResource(): Promise<$_model.DescribeAvailableResourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeAvailableResourceWithOptions(runtime);
  }

  /**
   * You can call DescribeAvailableResourceInfo to query the specifications of purchasable resources for instance creation.
   * 
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeAvailableResourceInfoResponse
   */
  async describeAvailableResourceInfoWithOptions(runtime: $dara.RuntimeOptions): Promise<$_model.DescribeAvailableResourceInfoResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "DescribeAvailableResourceInfo",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeAvailableResourceInfoResponse>(await this.callApi(params, req, runtime), new $_model.DescribeAvailableResourceInfoResponse({}));
  }

  /**
   * You can call DescribeAvailableResourceInfo to query the specifications of purchasable resources for instance creation.
   * @returns DescribeAvailableResourceInfoResponse
   */
  async describeAvailableResourceInfo(): Promise<$_model.DescribeAvailableResourceInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeAvailableResourceInfoWithOptions(runtime);
  }

  /**
   * Queries available bandwidth metering methods.
   * 
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeBandWithdChargeTypeResponse
   */
  async describeBandWithdChargeTypeWithOptions(runtime: $dara.RuntimeOptions): Promise<$_model.DescribeBandWithdChargeTypeResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "DescribeBandWithdChargeType",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeBandWithdChargeTypeResponse>(await this.callApi(params, req, runtime), new $_model.DescribeBandWithdChargeTypeResponse({}));
  }

  /**
   * Queries available bandwidth metering methods.
   * @returns DescribeBandWithdChargeTypeResponse
   */
  async describeBandWithdChargeType(): Promise<$_model.DescribeBandWithdChargeTypeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeBandWithdChargeTypeWithOptions(runtime);
  }

  /**
   * Queries the metering method for the bandwidth.
   * 
   * @param request - DescribeBandwitdhByInternetChargeTypeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeBandwitdhByInternetChargeTypeResponse
   */
  async describeBandwitdhByInternetChargeTypeWithOptions(request: $_model.DescribeBandwitdhByInternetChargeTypeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeBandwitdhByInternetChargeTypeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.ensRegionId)) {
      query["EnsRegionId"] = request.ensRegionId;
    }

    if (!$dara.isNull(request.isp)) {
      query["Isp"] = request.isp;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeBandwitdhByInternetChargeType",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeBandwitdhByInternetChargeTypeResponse>(await this.callApi(params, req, runtime), new $_model.DescribeBandwitdhByInternetChargeTypeResponse({}));
  }

  /**
   * Queries the metering method for the bandwidth.
   * 
   * @param request - DescribeBandwitdhByInternetChargeTypeRequest
   * @returns DescribeBandwitdhByInternetChargeTypeResponse
   */
  async describeBandwitdhByInternetChargeType(request: $_model.DescribeBandwitdhByInternetChargeTypeRequest): Promise<$_model.DescribeBandwitdhByInternetChargeTypeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeBandwitdhByInternetChargeTypeWithOptions(request, runtime);
  }

  /**
   * Queries the available cloud disk resources in a region.
   * 
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeCloudDiskAvailableResourceInfoResponse
   */
  async describeCloudDiskAvailableResourceInfoWithOptions(runtime: $dara.RuntimeOptions): Promise<$_model.DescribeCloudDiskAvailableResourceInfoResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "DescribeCloudDiskAvailableResourceInfo",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeCloudDiskAvailableResourceInfoResponse>(await this.callApi(params, req, runtime), new $_model.DescribeCloudDiskAvailableResourceInfoResponse({}));
  }

  /**
   * Queries the available cloud disk resources in a region.
   * @returns DescribeCloudDiskAvailableResourceInfoResponse
   */
  async describeCloudDiskAvailableResourceInfo(): Promise<$_model.DescribeCloudDiskAvailableResourceInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeCloudDiskAvailableResourceInfoWithOptions(runtime);
  }

  /**
   * The specifications of available resources are queried when you create a disk.
   * 
   * @param tmpReq - DescribeCloudDiskTypesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeCloudDiskTypesResponse
   */
  async describeCloudDiskTypesWithOptions(tmpReq: $_model.DescribeCloudDiskTypesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeCloudDiskTypesResponse> {
    tmpReq.validate();
    let request = new $_model.DescribeCloudDiskTypesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.ensRegionIds)) {
      request.ensRegionIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.ensRegionIds, "EnsRegionIds", "json");
    }

    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeCloudDiskTypes",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeCloudDiskTypesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeCloudDiskTypesResponse({}));
  }

  /**
   * The specifications of available resources are queried when you create a disk.
   * 
   * @param request - DescribeCloudDiskTypesRequest
   * @returns DescribeCloudDiskTypesResponse
   */
  async describeCloudDiskTypes(request: $_model.DescribeCloudDiskTypesRequest): Promise<$_model.DescribeCloudDiskTypesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeCloudDiskTypesWithOptions(request, runtime);
  }

  /**
   * Queries edge container clusters.
   * 
   * @remarks
   * - Single-user call frequency: 100 calls per second.
   * 
   * @param request - DescribeClusterRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeClusterResponse
   */
  async describeClusterWithOptions(request: $_model.DescribeClusterRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeClusterResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clusterId)) {
      query["ClusterId"] = request.clusterId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeCluster",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeClusterResponse>(await this.callApi(params, req, runtime), new $_model.DescribeClusterResponse({}));
  }

  /**
   * Queries edge container clusters.
   * 
   * @remarks
   * - Single-user call frequency: 100 calls per second.
   * 
   * @param request - DescribeClusterRequest
   * @returns DescribeClusterResponse
   */
  async describeCluster(request: $_model.DescribeClusterRequest): Promise<$_model.DescribeClusterResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeClusterWithOptions(request, runtime);
  }

  /**
   * Retrieves the script for adding existing nodes to a cluster node pool. If you need to add existing Edge Node Service (ENS) instances to an ECK cluster as worker nodes or re-add node instances to a node pool after removing worker nodes, you can call this operation to obtain the script for manually adding existing nodes to the node pool.
   * 
   * @param request - DescribeClusterAttachScriptsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeClusterAttachScriptsResponse
   */
  async describeClusterAttachScriptsWithOptions(request: $_model.DescribeClusterAttachScriptsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeClusterAttachScriptsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clusterId)) {
      query["ClusterId"] = request.clusterId;
    }

    if (!$dara.isNull(request.nodepoolId)) {
      query["NodepoolId"] = request.nodepoolId;
    }

    if (!$dara.isNull(request.options)) {
      query["Options"] = request.options;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeClusterAttachScripts",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeClusterAttachScriptsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeClusterAttachScriptsResponse({}));
  }

  /**
   * Retrieves the script for adding existing nodes to a cluster node pool. If you need to add existing Edge Node Service (ENS) instances to an ECK cluster as worker nodes or re-add node instances to a node pool after removing worker nodes, you can call this operation to obtain the script for manually adding existing nodes to the node pool.
   * 
   * @param request - DescribeClusterAttachScriptsRequest
   * @returns DescribeClusterAttachScriptsResponse
   */
  async describeClusterAttachScripts(request: $_model.DescribeClusterAttachScriptsRequest): Promise<$_model.DescribeClusterAttachScriptsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeClusterAttachScriptsWithOptions(request, runtime);
  }

  /**
   * Queries the details of a cluster.
   * 
   * @remarks
   * - Rate limit per user: 100 calls per second.
   * 
   * @param request - DescribeClusterDetailRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeClusterDetailResponse
   */
  async describeClusterDetailWithOptions(request: $_model.DescribeClusterDetailRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeClusterDetailResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clusterId)) {
      query["ClusterId"] = request.clusterId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeClusterDetail",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeClusterDetailResponse>(await this.callApi(params, req, runtime), new $_model.DescribeClusterDetailResponse({}));
  }

  /**
   * Queries the details of a cluster.
   * 
   * @remarks
   * - Rate limit per user: 100 calls per second.
   * 
   * @param request - DescribeClusterDetailRequest
   * @returns DescribeClusterDetailResponse
   */
  async describeClusterDetail(request: $_model.DescribeClusterDetailRequest): Promise<$_model.DescribeClusterDetailResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeClusterDetailWithOptions(request, runtime);
  }

  /**
   * Queries the certificate of an edge container cluster.
   * 
   * @remarks
   * - Single-user call frequency: 100 calls per second.
   * 
   * @param request - DescribeClusterKubeConfigRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeClusterKubeConfigResponse
   */
  async describeClusterKubeConfigWithOptions(request: $_model.DescribeClusterKubeConfigRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeClusterKubeConfigResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clusterId)) {
      query["ClusterId"] = request.clusterId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeClusterKubeConfig",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeClusterKubeConfigResponse>(await this.callApi(params, req, runtime), new $_model.DescribeClusterKubeConfigResponse({}));
  }

  /**
   * Queries the certificate of an edge container cluster.
   * 
   * @remarks
   * - Single-user call frequency: 100 calls per second.
   * 
   * @param request - DescribeClusterKubeConfigRequest
   * @returns DescribeClusterKubeConfigResponse
   */
  async describeClusterKubeConfig(request: $_model.DescribeClusterKubeConfigRequest): Promise<$_model.DescribeClusterKubeConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeClusterKubeConfigWithOptions(request, runtime);
  }

  /**
   * Queries all node pools in a cluster.
   * 
   * @remarks
   * - Rate limit per user: 100 calls per second.
   * 
   * @param request - DescribeClusterNodePoolsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeClusterNodePoolsResponse
   */
  async describeClusterNodePoolsWithOptions(request: $_model.DescribeClusterNodePoolsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeClusterNodePoolsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clusterId)) {
      query["ClusterId"] = request.clusterId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeClusterNodePools",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeClusterNodePoolsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeClusterNodePoolsResponse({}));
  }

  /**
   * Queries all node pools in a cluster.
   * 
   * @remarks
   * - Rate limit per user: 100 calls per second.
   * 
   * @param request - DescribeClusterNodePoolsRequest
   * @returns DescribeClusterNodePoolsResponse
   */
  async describeClusterNodePools(request: $_model.DescribeClusterNodePoolsRequest): Promise<$_model.DescribeClusterNodePoolsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeClusterNodePoolsWithOptions(request, runtime);
  }

  /**
   * Queries a list of nodes that meet specific conditions.
   * 
   * @remarks
   * - Rate limit per user: 100 calls per second.
   * 
   * @param request - DescribeClusterNodesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeClusterNodesResponse
   */
  async describeClusterNodesWithOptions(request: $_model.DescribeClusterNodesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeClusterNodesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clusterId)) {
      query["ClusterId"] = request.clusterId;
    }

    if (!$dara.isNull(request.nodepoolId)) {
      query["NodepoolId"] = request.nodepoolId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeClusterNodes",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeClusterNodesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeClusterNodesResponse({}));
  }

  /**
   * Queries a list of nodes that meet specific conditions.
   * 
   * @remarks
   * - Rate limit per user: 100 calls per second.
   * 
   * @param request - DescribeClusterNodesRequest
   * @returns DescribeClusterNodesResponse
   */
  async describeClusterNodes(request: $_model.DescribeClusterNodesRequest): Promise<$_model.DescribeClusterNodesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeClusterNodesWithOptions(request, runtime);
  }

  /**
   * Retrieves the KubeConfig of a specified cluster. KubeConfig is used to configure access credentials for an ECK cluster on the client side, including identity and authentication data for accessing the target cluster. When you use kubectl for cluster management, you must first connect to the cluster by using KubeConfig. You can invoke the DescribeClusterUserKubeconfig operation to query the KubeConfig of the specified cluster.
   * 
   * @remarks
   * - Rate limit per user: 100 calls per second.
   * 
   * @param request - DescribeClusterUserKubeconfigRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeClusterUserKubeconfigResponse
   */
  async describeClusterUserKubeconfigWithOptions(request: $_model.DescribeClusterUserKubeconfigRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeClusterUserKubeconfigResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clusterId)) {
      query["ClusterId"] = request.clusterId;
    }

    if (!$dara.isNull(request.privateIpAddress)) {
      query["PrivateIpAddress"] = request.privateIpAddress;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeClusterUserKubeconfig",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeClusterUserKubeconfigResponse>(await this.callApi(params, req, runtime), new $_model.DescribeClusterUserKubeconfigResponse({}));
  }

  /**
   * Retrieves the KubeConfig of a specified cluster. KubeConfig is used to configure access credentials for an ECK cluster on the client side, including identity and authentication data for accessing the target cluster. When you use kubectl for cluster management, you must first connect to the cluster by using KubeConfig. You can invoke the DescribeClusterUserKubeconfig operation to query the KubeConfig of the specified cluster.
   * 
   * @remarks
   * - Rate limit per user: 100 calls per second.
   * 
   * @param request - DescribeClusterUserKubeconfigRequest
   * @returns DescribeClusterUserKubeconfigResponse
   */
  async describeClusterUserKubeconfig(request: $_model.DescribeClusterUserKubeconfigRequest): Promise<$_model.DescribeClusterUserKubeconfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeClusterUserKubeconfigWithOptions(request, runtime);
  }

  /**
   * Queries a list of clusters.
   * 
   * @param request - DescribeClustersV1Request
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeClustersV1Response
   */
  async describeClustersV1WithOptions(request: $_model.DescribeClustersV1Request, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeClustersV1Response> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clusterId)) {
      query["ClusterId"] = request.clusterId;
    }

    if (!$dara.isNull(request.clusterType)) {
      query["ClusterType"] = request.clusterType;
    }

    if (!$dara.isNull(request.ensRegionId)) {
      query["EnsRegionId"] = request.ensRegionId;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.profile)) {
      query["Profile"] = request.profile;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeClustersV1",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeClustersV1Response>(await this.callApi(params, req, runtime), new $_model.DescribeClustersV1Response({}));
  }

  /**
   * Queries a list of clusters.
   * 
   * @param request - DescribeClustersV1Request
   * @returns DescribeClustersV1Response
   */
  async describeClustersV1(request: $_model.DescribeClustersV1Request): Promise<$_model.DescribeClustersV1Response> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeClustersV1WithOptions(request, runtime);
  }

  /**
   * Queries the results of creating an instance.
   * 
   * @param request - DescribeCreatePrePaidInstanceResultRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeCreatePrePaidInstanceResultResponse
   */
  async describeCreatePrePaidInstanceResultWithOptions(request: $_model.DescribeCreatePrePaidInstanceResultRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeCreatePrePaidInstanceResultResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeCreatePrePaidInstanceResult",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeCreatePrePaidInstanceResultResponse>(await this.callApi(params, req, runtime), new $_model.DescribeCreatePrePaidInstanceResultResponse({}));
  }

  /**
   * Queries the results of creating an instance.
   * 
   * @param request - DescribeCreatePrePaidInstanceResultRequest
   * @returns DescribeCreatePrePaidInstanceResultResponse
   */
  async describeCreatePrePaidInstanceResult(request: $_model.DescribeCreatePrePaidInstanceResultRequest): Promise<$_model.DescribeCreatePrePaidInstanceResultResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeCreatePrePaidInstanceResultWithOptions(request, runtime);
  }

  /**
   * Queries the distribution status of data files on application edge resource instances.
   * 
   * @param tmpReq - DescribeDataDistResultRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeDataDistResultResponse
   */
  async describeDataDistResultWithOptions(tmpReq: $_model.DescribeDataDistResultRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeDataDistResultResponse> {
    tmpReq.validate();
    let request = new $_model.DescribeDataDistResultShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.ensRegionIds)) {
      request.ensRegionIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.ensRegionIds, "EnsRegionIds", "json");
    }

    let query = { };
    if (!$dara.isNull(request.appId)) {
      query["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.dataNames)) {
      query["DataNames"] = request.dataNames;
    }

    if (!$dara.isNull(request.dataVersions)) {
      query["DataVersions"] = request.dataVersions;
    }

    if (!$dara.isNull(request.ensRegionIdsShrink)) {
      query["EnsRegionIds"] = request.ensRegionIdsShrink;
    }

    if (!$dara.isNull(request.instanceIds)) {
      query["InstanceIds"] = request.instanceIds;
    }

    if (!$dara.isNull(request.maxDate)) {
      query["MaxDate"] = request.maxDate;
    }

    if (!$dara.isNull(request.minDate)) {
      query["MinDate"] = request.minDate;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeDataDistResult",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeDataDistResultResponse>(await this.callApi(params, req, runtime), new $_model.DescribeDataDistResultResponse({}));
  }

  /**
   * Queries the distribution status of data files on application edge resource instances.
   * 
   * @param request - DescribeDataDistResultRequest
   * @returns DescribeDataDistResultResponse
   */
  async describeDataDistResult(request: $_model.DescribeDataDistResultRequest): Promise<$_model.DescribeDataDistResultResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeDataDistResultWithOptions(request, runtime);
  }

  /**
   * Retrieves the download URLs of application data on file servers and returns the list of file servers to which the data is successfully pre-pushed.
   * 
   * @param request - DescribeDataDownloadURLRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeDataDownloadURLResponse
   */
  async describeDataDownloadURLWithOptions(request: $_model.DescribeDataDownloadURLRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeDataDownloadURLResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeDataDownloadURL",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeDataDownloadURLResponse>(await this.callApi(params, req, runtime), new $_model.DescribeDataDownloadURLResponse({}));
  }

  /**
   * Retrieves the download URLs of application data on file servers and returns the list of file servers to which the data is successfully pre-pushed.
   * 
   * @param request - DescribeDataDownloadURLRequest
   * @returns DescribeDataDownloadURLResponse
   */
  async describeDataDownloadURL(request: $_model.DescribeDataDownloadURLRequest): Promise<$_model.DescribeDataDownloadURLResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeDataDownloadURLWithOptions(request, runtime);
  }

  /**
   * Queries the pre-push status of data files for an application on edge nodes.
   * 
   * @remarks
   * Queries the pre-push results of application data. Before you call this operation, make sure that the Edge Node Service (ENS) edge application hosting service is activated for your account.
   * 
   * @param request - DescribeDataPushResultRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeDataPushResultResponse
   */
  async describeDataPushResultWithOptions(request: $_model.DescribeDataPushResultRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeDataPushResultResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appId)) {
      query["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.dataNames)) {
      query["DataNames"] = request.dataNames;
    }

    if (!$dara.isNull(request.dataVersions)) {
      query["DataVersions"] = request.dataVersions;
    }

    if (!$dara.isNull(request.maxDate)) {
      query["MaxDate"] = request.maxDate;
    }

    if (!$dara.isNull(request.minDate)) {
      query["MinDate"] = request.minDate;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.regionIds)) {
      query["RegionIds"] = request.regionIds;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeDataPushResult",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeDataPushResultResponse>(await this.callApi(params, req, runtime), new $_model.DescribeDataPushResultResponse({}));
  }

  /**
   * Queries the pre-push status of data files for an application on edge nodes.
   * 
   * @remarks
   * Queries the pre-push results of application data. Before you call this operation, make sure that the Edge Node Service (ENS) edge application hosting service is activated for your account.
   * 
   * @param request - DescribeDataPushResultRequest
   * @returns DescribeDataPushResultResponse
   */
  async describeDataPushResult(request: $_model.DescribeDataPushResultRequest): Promise<$_model.DescribeDataPushResultResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeDataPushResultWithOptions(request, runtime);
  }

  /**
   * Queries a list of basic attributes for an edge application, including instances and virtual device network statuses.
   * 
   * @param request - DescribeDeviceServiceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeDeviceServiceResponse
   */
  async describeDeviceServiceWithOptions(request: $_model.DescribeDeviceServiceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeDeviceServiceResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeDeviceService",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeDeviceServiceResponse>(await this.callApi(params, req, runtime), new $_model.DescribeDeviceServiceResponse({}));
  }

  /**
   * Queries a list of basic attributes for an edge application, including instances and virtual device network statuses.
   * 
   * @param request - DescribeDeviceServiceRequest
   * @returns DescribeDeviceServiceResponse
   */
  async describeDeviceService(request: $_model.DescribeDeviceServiceRequest): Promise<$_model.DescribeDeviceServiceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeDeviceServiceWithOptions(request, runtime);
  }

  /**
   * Queries disk IOPS monitoring data.
   * 
   * @param request - DescribeDiskIopsListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeDiskIopsListResponse
   */
  async describeDiskIopsListWithOptions(request: $_model.DescribeDiskIopsListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeDiskIopsListResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeDiskIopsList",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeDiskIopsListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeDiskIopsListResponse({}));
  }

  /**
   * Queries disk IOPS monitoring data.
   * 
   * @param request - DescribeDiskIopsListRequest
   * @returns DescribeDiskIopsListResponse
   */
  async describeDiskIopsList(request: $_model.DescribeDiskIopsListRequest): Promise<$_model.DescribeDiskIopsListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeDiskIopsListWithOptions(request, runtime);
  }

  /**
   * Queries the details of one or more created cloud disks.
   * 
   * @param request - DescribeDisksRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeDisksResponse
   */
  async describeDisksWithOptions(request: $_model.DescribeDisksRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeDisksResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.category)) {
      query["Category"] = request.category;
    }

    if (!$dara.isNull(request.diskChargeType)) {
      query["DiskChargeType"] = request.diskChargeType;
    }

    if (!$dara.isNull(request.diskId)) {
      query["DiskId"] = request.diskId;
    }

    if (!$dara.isNull(request.diskIds)) {
      query["DiskIds"] = request.diskIds;
    }

    if (!$dara.isNull(request.diskName)) {
      query["DiskName"] = request.diskName;
    }

    if (!$dara.isNull(request.diskType)) {
      query["DiskType"] = request.diskType;
    }

    if (!$dara.isNull(request.ensRegionId)) {
      query["EnsRegionId"] = request.ensRegionId;
    }

    if (!$dara.isNull(request.ensRegionIds)) {
      query["EnsRegionIds"] = request.ensRegionIds;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.orderByParams)) {
      query["OrderByParams"] = request.orderByParams;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.snapshotId)) {
      query["SnapshotId"] = request.snapshotId;
    }

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    if (!$dara.isNull(request.type)) {
      query["Type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeDisks",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeDisksResponse>(await this.callApi(params, req, runtime), new $_model.DescribeDisksResponse({}));
  }

  /**
   * Queries the details of one or more created cloud disks.
   * 
   * @param request - DescribeDisksRequest
   * @returns DescribeDisksResponse
   */
  async describeDisks(request: $_model.DescribeDisksRequest): Promise<$_model.DescribeDisksResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeDisksWithOptions(request, runtime);
  }

  /**
   * Queries the specifications of available resources for purchase when creating an instance.
   * 
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeElbAvailableResourceInfoResponse
   */
  async describeElbAvailableResourceInfoWithOptions(runtime: $dara.RuntimeOptions): Promise<$_model.DescribeElbAvailableResourceInfoResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "DescribeElbAvailableResourceInfo",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeElbAvailableResourceInfoResponse>(await this.callApi(params, req, runtime), new $_model.DescribeElbAvailableResourceInfoResponse({}));
  }

  /**
   * Queries the specifications of available resources for purchase when creating an instance.
   * @returns DescribeElbAvailableResourceInfoResponse
   */
  async describeElbAvailableResourceInfo(): Promise<$_model.DescribeElbAvailableResourceInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeElbAvailableResourceInfoWithOptions(runtime);
  }

  /**
   * 描述商品code
   * 
   * @param request - DescribeEnsCommodityCodeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeEnsCommodityCodeResponse
   */
  async describeEnsCommodityCodeWithOptions(request: $_model.DescribeEnsCommodityCodeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeEnsCommodityCodeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.commodityCode)) {
      query["CommodityCode"] = request.commodityCode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeEnsCommodityCode",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeEnsCommodityCodeResponse>(await this.callApi(params, req, runtime), new $_model.DescribeEnsCommodityCodeResponse({}));
  }

  /**
   * 描述商品code
   * 
   * @param request - DescribeEnsCommodityCodeRequest
   * @returns DescribeEnsCommodityCodeResponse
   */
  async describeEnsCommodityCode(request: $_model.DescribeEnsCommodityCodeRequest): Promise<$_model.DescribeEnsCommodityCodeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeEnsCommodityCodeWithOptions(request, runtime);
  }

  /**
   * 获取模块code
   * 
   * @param request - DescribeEnsCommodityModuleCodeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeEnsCommodityModuleCodeResponse
   */
  async describeEnsCommodityModuleCodeWithOptions(request: $_model.DescribeEnsCommodityModuleCodeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeEnsCommodityModuleCodeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.commodityCode)) {
      query["CommodityCode"] = request.commodityCode;
    }

    if (!$dara.isNull(request.moduleCode)) {
      query["ModuleCode"] = request.moduleCode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeEnsCommodityModuleCode",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeEnsCommodityModuleCodeResponse>(await this.callApi(params, req, runtime), new $_model.DescribeEnsCommodityModuleCodeResponse({}));
  }

  /**
   * 获取模块code
   * 
   * @param request - DescribeEnsCommodityModuleCodeRequest
   * @returns DescribeEnsCommodityModuleCodeResponse
   */
  async describeEnsCommodityModuleCode(request: $_model.DescribeEnsCommodityModuleCodeRequest): Promise<$_model.DescribeEnsCommodityModuleCodeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeEnsCommodityModuleCodeWithOptions(request, runtime);
  }

  /**
   * Queries elastic IP addresses (EIPs).
   * 
   * @param request - DescribeEnsEipAddressesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeEnsEipAddressesResponse
   */
  async describeEnsEipAddressesWithOptions(request: $_model.DescribeEnsEipAddressesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeEnsEipAddressesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.allocationId)) {
      query["AllocationId"] = request.allocationId;
    }

    if (!$dara.isNull(request.associatedInstanceId)) {
      query["AssociatedInstanceId"] = request.associatedInstanceId;
    }

    if (!$dara.isNull(request.associatedInstanceType)) {
      query["AssociatedInstanceType"] = request.associatedInstanceType;
    }

    if (!$dara.isNull(request.eipAddress)) {
      query["EipAddress"] = request.eipAddress;
    }

    if (!$dara.isNull(request.eipName)) {
      query["EipName"] = request.eipName;
    }

    if (!$dara.isNull(request.ensRegionId)) {
      query["EnsRegionId"] = request.ensRegionId;
    }

    if (!$dara.isNull(request.ensRegionIds)) {
      query["EnsRegionIds"] = request.ensRegionIds;
    }

    if (!$dara.isNull(request.icmpReplyEnabled)) {
      query["IcmpReplyEnabled"] = request.icmpReplyEnabled;
    }

    if (!$dara.isNull(request.lockReason)) {
      query["LockReason"] = request.lockReason;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.standby)) {
      query["Standby"] = request.standby;
    }

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeEnsEipAddresses",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeEnsEipAddressesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeEnsEipAddressesResponse({}));
  }

  /**
   * Queries elastic IP addresses (EIPs).
   * 
   * @param request - DescribeEnsEipAddressesRequest
   * @returns DescribeEnsEipAddressesResponse
   */
  async describeEnsEipAddresses(request: $_model.DescribeEnsEipAddressesRequest): Promise<$_model.DescribeEnsEipAddressesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeEnsEipAddressesWithOptions(request, runtime);
  }

  /**
   * Invokes DescribeEnsNetDistrict to query the regions where EPS resources can be created.
   * 
   * @param request - DescribeEnsNetDistrictRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeEnsNetDistrictResponse
   */
  async describeEnsNetDistrictWithOptions(request: $_model.DescribeEnsNetDistrictRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeEnsNetDistrictResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.netDistrictCode)) {
      query["NetDistrictCode"] = request.netDistrictCode;
    }

    if (!$dara.isNull(request.netDistrictCodeNode)) {
      query["NetDistrictCodeNode"] = request.netDistrictCodeNode;
    }

    if (!$dara.isNull(request.netLevelCode)) {
      query["NetLevelCode"] = request.netLevelCode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeEnsNetDistrict",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeEnsNetDistrictResponse>(await this.callApi(params, req, runtime), new $_model.DescribeEnsNetDistrictResponse({}));
  }

  /**
   * Invokes DescribeEnsNetDistrict to query the regions where EPS resources can be created.
   * 
   * @param request - DescribeEnsNetDistrictRequest
   * @returns DescribeEnsNetDistrictResponse
   */
  async describeEnsNetDistrict(request: $_model.DescribeEnsNetDistrictRequest): Promise<$_model.DescribeEnsNetDistrictResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeEnsNetDistrictWithOptions(request, runtime);
  }

  /**
   * Queries the supported network levels.
   * 
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeEnsNetLevelResponse
   */
  async describeEnsNetLevelWithOptions(runtime: $dara.RuntimeOptions): Promise<$_model.DescribeEnsNetLevelResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "DescribeEnsNetLevel",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeEnsNetLevelResponse>(await this.callApi(params, req, runtime), new $_model.DescribeEnsNetLevelResponse({}));
  }

  /**
   * Queries the supported network levels.
   * @returns DescribeEnsNetLevelResponse
   */
  async describeEnsNetLevel(): Promise<$_model.DescribeEnsNetLevelResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeEnsNetLevelWithOptions(runtime);
  }

  /**
   * Queries the supported districts and ISPs, and their quantities.
   * 
   * @param request - DescribeEnsNetSaleDistrictRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeEnsNetSaleDistrictResponse
   */
  async describeEnsNetSaleDistrictWithOptions(request: $_model.DescribeEnsNetSaleDistrictRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeEnsNetSaleDistrictResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.netDistrictCode)) {
      query["NetDistrictCode"] = request.netDistrictCode;
    }

    if (!$dara.isNull(request.netLevelCode)) {
      query["NetLevelCode"] = request.netLevelCode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeEnsNetSaleDistrict",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeEnsNetSaleDistrictResponse>(await this.callApi(params, req, runtime), new $_model.DescribeEnsNetSaleDistrictResponse({}));
  }

  /**
   * Queries the supported districts and ISPs, and their quantities.
   * 
   * @param request - DescribeEnsNetSaleDistrictRequest
   * @returns DescribeEnsNetSaleDistrictResponse
   */
  async describeEnsNetSaleDistrict(request: $_model.DescribeEnsNetSaleDistrictRequest): Promise<$_model.DescribeEnsNetSaleDistrictResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeEnsNetSaleDistrictWithOptions(request, runtime);
  }

  /**
   * Queries whether an edge zone supports IPv6.
   * 
   * @param request - DescribeEnsRegionIdIpv6InfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeEnsRegionIdIpv6InfoResponse
   */
  async describeEnsRegionIdIpv6InfoWithOptions(request: $_model.DescribeEnsRegionIdIpv6InfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeEnsRegionIdIpv6InfoResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ensRegionId)) {
      query["EnsRegionId"] = request.ensRegionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeEnsRegionIdIpv6Info",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeEnsRegionIdIpv6InfoResponse>(await this.callApi(params, req, runtime), new $_model.DescribeEnsRegionIdIpv6InfoResponse({}));
  }

  /**
   * Queries whether an edge zone supports IPv6.
   * 
   * @param request - DescribeEnsRegionIdIpv6InfoRequest
   * @returns DescribeEnsRegionIdIpv6InfoResponse
   */
  async describeEnsRegionIdIpv6Info(request: $_model.DescribeEnsRegionIdIpv6InfoRequest): Promise<$_model.DescribeEnsRegionIdIpv6InfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeEnsRegionIdIpv6InfoWithOptions(request, runtime);
  }

  /**
   * Queries the resource status of edge zones.
   * 
   * @remarks
   * ***
   * 
   * @param request - DescribeEnsRegionIdResourceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeEnsRegionIdResourceResponse
   */
  async describeEnsRegionIdResourceWithOptions(request: $_model.DescribeEnsRegionIdResourceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeEnsRegionIdResourceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.isp)) {
      query["Isp"] = request.isp;
    }

    if (!$dara.isNull(request.orderByParams)) {
      query["OrderByParams"] = request.orderByParams;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeEnsRegionIdResource",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeEnsRegionIdResourceResponse>(await this.callApi(params, req, runtime), new $_model.DescribeEnsRegionIdResourceResponse({}));
  }

  /**
   * Queries the resource status of edge zones.
   * 
   * @remarks
   * ***
   * 
   * @param request - DescribeEnsRegionIdResourceRequest
   * @returns DescribeEnsRegionIdResourceResponse
   */
  async describeEnsRegionIdResource(request: $_model.DescribeEnsRegionIdResourceRequest): Promise<$_model.DescribeEnsRegionIdResourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeEnsRegionIdResourceWithOptions(request, runtime);
  }

  /**
   * Queries a list of available ENS nodes.
   * 
   * @param request - DescribeEnsRegionsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeEnsRegionsResponse
   */
  async describeEnsRegionsWithOptions(request: $_model.DescribeEnsRegionsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeEnsRegionsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ensRegionId)) {
      query["EnsRegionId"] = request.ensRegionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeEnsRegions",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeEnsRegionsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeEnsRegionsResponse({}));
  }

  /**
   * Queries a list of available ENS nodes.
   * 
   * @param request - DescribeEnsRegionsRequest
   * @returns DescribeEnsRegionsResponse
   */
  async describeEnsRegions(request: $_model.DescribeEnsRegionsRequest): Promise<$_model.DescribeEnsRegionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeEnsRegionsWithOptions(request, runtime);
  }

  /**
   * Queries the summary of virtual machine, disk, and network usage in Edge Node Service (ENS).
   * 
   * @param request - DescribeEnsResourceUsageRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeEnsResourceUsageResponse
   */
  async describeEnsResourceUsageWithOptions(request: $_model.DescribeEnsResourceUsageRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeEnsResourceUsageResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeEnsResourceUsage",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeEnsResourceUsageResponse>(await this.callApi(params, req, runtime), new $_model.DescribeEnsResourceUsageResponse({}));
  }

  /**
   * Queries the summary of virtual machine, disk, and network usage in Edge Node Service (ENS).
   * 
   * @param request - DescribeEnsResourceUsageRequest
   * @returns DescribeEnsResourceUsageResponse
   */
  async describeEnsResourceUsage(request: $_model.DescribeEnsResourceUsageRequest): Promise<$_model.DescribeEnsResourceUsageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeEnsResourceUsageWithOptions(request, runtime);
  }

  /**
   * Queries the routing entry list.
   * 
   * @param request - DescribeEnsRouteEntryListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeEnsRouteEntryListResponse
   */
  async describeEnsRouteEntryListWithOptions(request: $_model.DescribeEnsRouteEntryListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeEnsRouteEntryListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.destinationCidrBlock)) {
      query["DestinationCidrBlock"] = request.destinationCidrBlock;
    }

    if (!$dara.isNull(request.nextHopId)) {
      query["NextHopId"] = request.nextHopId;
    }

    if (!$dara.isNull(request.nextHopType)) {
      query["NextHopType"] = request.nextHopType;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.routeEntryId)) {
      query["RouteEntryId"] = request.routeEntryId;
    }

    if (!$dara.isNull(request.routeEntryName)) {
      query["RouteEntryName"] = request.routeEntryName;
    }

    if (!$dara.isNull(request.routeEntryType)) {
      query["RouteEntryType"] = request.routeEntryType;
    }

    if (!$dara.isNull(request.routeTableId)) {
      query["RouteTableId"] = request.routeTableId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeEnsRouteEntryList",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeEnsRouteEntryListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeEnsRouteEntryListResponse({}));
  }

  /**
   * Queries the routing entry list.
   * 
   * @param request - DescribeEnsRouteEntryListRequest
   * @returns DescribeEnsRouteEntryListResponse
   */
  async describeEnsRouteEntryList(request: $_model.DescribeEnsRouteEntryListRequest): Promise<$_model.DescribeEnsRouteEntryListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeEnsRouteEntryListWithOptions(request, runtime);
  }

  /**
   * Queries the list of route tables.
   * 
   * @param request - DescribeEnsRouteTablesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeEnsRouteTablesResponse
   */
  async describeEnsRouteTablesWithOptions(request: $_model.DescribeEnsRouteTablesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeEnsRouteTablesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.associateType)) {
      query["AssociateType"] = request.associateType;
    }

    if (!$dara.isNull(request.ensRegionId)) {
      query["EnsRegionId"] = request.ensRegionId;
    }

    if (!$dara.isNull(request.ensRegionIds)) {
      query["EnsRegionIds"] = request.ensRegionIds;
    }

    if (!$dara.isNull(request.networkId)) {
      query["NetworkId"] = request.networkId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.routeTableId)) {
      query["RouteTableId"] = request.routeTableId;
    }

    if (!$dara.isNull(request.routeTableName)) {
      query["RouteTableName"] = request.routeTableName;
    }

    if (!$dara.isNull(request.type)) {
      query["Type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeEnsRouteTables",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeEnsRouteTablesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeEnsRouteTablesResponse({}));
  }

  /**
   * Queries the list of route tables.
   * 
   * @param request - DescribeEnsRouteTablesRequest
   * @returns DescribeEnsRouteTablesResponse
   */
  async describeEnsRouteTables(request: $_model.DescribeEnsRouteTablesRequest): Promise<$_model.DescribeEnsRouteTablesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeEnsRouteTablesWithOptions(request, runtime);
  }

  /**
   * 展示配置的售卖约束信息
   * 
   * @param request - DescribeEnsSaleControlRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeEnsSaleControlResponse
   */
  async describeEnsSaleControlWithOptions(request: $_model.DescribeEnsSaleControlRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeEnsSaleControlResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.aliUidAccount)) {
      query["AliUidAccount"] = request.aliUidAccount;
    }

    if (!$dara.isNull(request.commodityCode)) {
      query["CommodityCode"] = request.commodityCode;
    }

    if (!$dara.isNull(request.customAccount)) {
      query["CustomAccount"] = request.customAccount;
    }

    if (!$dara.isNull(request.moduleCode)) {
      query["ModuleCode"] = request.moduleCode;
    }

    if (!$dara.isNull(request.orderType)) {
      query["OrderType"] = request.orderType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeEnsSaleControl",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeEnsSaleControlResponse>(await this.callApi(params, req, runtime), new $_model.DescribeEnsSaleControlResponse({}));
  }

  /**
   * 展示配置的售卖约束信息
   * 
   * @param request - DescribeEnsSaleControlRequest
   * @returns DescribeEnsSaleControlResponse
   */
  async describeEnsSaleControl(request: $_model.DescribeEnsSaleControlRequest): Promise<$_model.DescribeEnsSaleControlResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeEnsSaleControlWithOptions(request, runtime);
  }

  /**
   * 获取可用资源
   * 
   * @param request - DescribeEnsSaleControlAvailableResourceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeEnsSaleControlAvailableResourceResponse
   */
  async describeEnsSaleControlAvailableResourceWithOptions(request: $_model.DescribeEnsSaleControlAvailableResourceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeEnsSaleControlAvailableResourceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.commodityCode)) {
      query["CommodityCode"] = request.commodityCode;
    }

    if (!$dara.isNull(request.customAccount)) {
      query["CustomAccount"] = request.customAccount;
    }

    if (!$dara.isNull(request.orderType)) {
      query["OrderType"] = request.orderType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeEnsSaleControlAvailableResource",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeEnsSaleControlAvailableResourceResponse>(await this.callApi(params, req, runtime), new $_model.DescribeEnsSaleControlAvailableResourceResponse({}));
  }

  /**
   * 获取可用资源
   * 
   * @param request - DescribeEnsSaleControlAvailableResourceRequest
   * @returns DescribeEnsSaleControlAvailableResourceResponse
   */
  async describeEnsSaleControlAvailableResource(request: $_model.DescribeEnsSaleControlAvailableResourceRequest): Promise<$_model.DescribeEnsSaleControlAvailableResourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeEnsSaleControlAvailableResourceWithOptions(request, runtime);
  }

  /**
   * 获取售卖约束库存
   * 
   * @param request - DescribeEnsSaleControlStockRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeEnsSaleControlStockResponse
   */
  async describeEnsSaleControlStockWithOptions(request: $_model.DescribeEnsSaleControlStockRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeEnsSaleControlStockResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.aliUidAccount)) {
      query["AliUidAccount"] = request.aliUidAccount;
    }

    if (!$dara.isNull(request.commodityCode)) {
      query["CommodityCode"] = request.commodityCode;
    }

    if (!$dara.isNull(request.customAccount)) {
      query["CustomAccount"] = request.customAccount;
    }

    if (!$dara.isNull(request.moduleCode)) {
      query["ModuleCode"] = request.moduleCode;
    }

    if (!$dara.isNull(request.orderType)) {
      query["OrderType"] = request.orderType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeEnsSaleControlStock",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeEnsSaleControlStockResponse>(await this.callApi(params, req, runtime), new $_model.DescribeEnsSaleControlStockResponse({}));
  }

  /**
   * 获取售卖约束库存
   * 
   * @param request - DescribeEnsSaleControlStockRequest
   * @returns DescribeEnsSaleControlStockResponse
   */
  async describeEnsSaleControlStock(request: $_model.DescribeEnsSaleControlStockRequest): Promise<$_model.DescribeEnsSaleControlStockResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeEnsSaleControlStockWithOptions(request, runtime);
  }

  /**
   * Invokes DescribeEpnBandWidthData to query the network bandwidth usage of an edge-to-edge network.
   * 
   * @param request - DescribeEpnBandWidthDataRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeEpnBandWidthDataResponse
   */
  async describeEpnBandWidthDataWithOptions(request: $_model.DescribeEpnBandWidthDataRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeEpnBandWidthDataResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.EPNInstanceId)) {
      query["EPNInstanceId"] = request.EPNInstanceId;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.ensRegionId)) {
      query["EnsRegionId"] = request.ensRegionId;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.isp)) {
      query["Isp"] = request.isp;
    }

    if (!$dara.isNull(request.networkingModel)) {
      query["NetworkingModel"] = request.networkingModel;
    }

    if (!$dara.isNull(request.period)) {
      query["Period"] = request.period;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeEpnBandWidthData",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeEpnBandWidthDataResponse>(await this.callApi(params, req, runtime), new $_model.DescribeEpnBandWidthDataResponse({}));
  }

  /**
   * Invokes DescribeEpnBandWidthData to query the network bandwidth usage of an edge-to-edge network.
   * 
   * @param request - DescribeEpnBandWidthDataRequest
   * @returns DescribeEpnBandWidthDataResponse
   */
  async describeEpnBandWidthData(request: $_model.DescribeEpnBandWidthDataRequest): Promise<$_model.DescribeEpnBandWidthDataResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeEpnBandWidthDataWithOptions(request, runtime);
  }

  /**
   * Queries the metering method of the EPN bandwidth within a time period.
   * 
   * @param request - DescribeEpnBandwitdhByInternetChargeTypeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeEpnBandwitdhByInternetChargeTypeResponse
   */
  async describeEpnBandwitdhByInternetChargeTypeWithOptions(request: $_model.DescribeEpnBandwitdhByInternetChargeTypeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeEpnBandwitdhByInternetChargeTypeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.ensRegionId)) {
      query["EnsRegionId"] = request.ensRegionId;
    }

    if (!$dara.isNull(request.isp)) {
      query["Isp"] = request.isp;
    }

    if (!$dara.isNull(request.networkingModel)) {
      query["NetworkingModel"] = request.networkingModel;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeEpnBandwitdhByInternetChargeType",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeEpnBandwitdhByInternetChargeTypeResponse>(await this.callApi(params, req, runtime), new $_model.DescribeEpnBandwitdhByInternetChargeTypeResponse({}));
  }

  /**
   * Queries the metering method of the EPN bandwidth within a time period.
   * 
   * @param request - DescribeEpnBandwitdhByInternetChargeTypeRequest
   * @returns DescribeEpnBandwitdhByInternetChargeTypeResponse
   */
  async describeEpnBandwitdhByInternetChargeType(request: $_model.DescribeEpnBandwitdhByInternetChargeTypeRequest): Promise<$_model.DescribeEpnBandwitdhByInternetChargeTypeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeEpnBandwitdhByInternetChargeTypeWithOptions(request, runtime);
  }

  /**
   * Queries networking information about an EPN instance.
   * 
   * @remarks
   * In internal networking mode, the value of Instances is empty in the response. In public networking mode, the value of VSwitches is empty in the response.
   * 
   * @param request - DescribeEpnInstanceAttributeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeEpnInstanceAttributeResponse
   */
  async describeEpnInstanceAttributeWithOptions(request: $_model.DescribeEpnInstanceAttributeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeEpnInstanceAttributeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.EPNInstanceId)) {
      query["EPNInstanceId"] = request.EPNInstanceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeEpnInstanceAttribute",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeEpnInstanceAttributeResponse>(await this.callApi(params, req, runtime), new $_model.DescribeEpnInstanceAttributeResponse({}));
  }

  /**
   * Queries networking information about an EPN instance.
   * 
   * @remarks
   * In internal networking mode, the value of Instances is empty in the response. In public networking mode, the value of VSwitches is empty in the response.
   * 
   * @param request - DescribeEpnInstanceAttributeRequest
   * @returns DescribeEpnInstanceAttributeResponse
   */
  async describeEpnInstanceAttribute(request: $_model.DescribeEpnInstanceAttributeRequest): Promise<$_model.DescribeEpnInstanceAttributeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeEpnInstanceAttributeWithOptions(request, runtime);
  }

  /**
   * Queries EPN instances.
   * 
   * @param request - DescribeEpnInstancesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeEpnInstancesResponse
   */
  async describeEpnInstancesWithOptions(request: $_model.DescribeEpnInstancesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeEpnInstancesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.EPNInstanceId)) {
      query["EPNInstanceId"] = request.EPNInstanceId;
    }

    if (!$dara.isNull(request.EPNInstanceName)) {
      query["EPNInstanceName"] = request.EPNInstanceName;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeEpnInstances",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeEpnInstancesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeEpnInstancesResponse({}));
  }

  /**
   * Queries EPN instances.
   * 
   * @param request - DescribeEpnInstancesRequest
   * @returns DescribeEpnInstancesResponse
   */
  async describeEpnInstances(request: $_model.DescribeEpnInstancesRequest): Promise<$_model.DescribeEpnInstancesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeEpnInstancesWithOptions(request, runtime);
  }

  /**
   * Queries the metering data of the edge private network (EPN).
   * 
   * @param request - DescribeEpnMeasurementDataRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeEpnMeasurementDataResponse
   */
  async describeEpnMeasurementDataWithOptions(request: $_model.DescribeEpnMeasurementDataRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeEpnMeasurementDataResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.endDate)) {
      query["EndDate"] = request.endDate;
    }

    if (!$dara.isNull(request.startDate)) {
      query["StartDate"] = request.startDate;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeEpnMeasurementData",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeEpnMeasurementDataResponse>(await this.callApi(params, req, runtime), new $_model.DescribeEpnMeasurementDataResponse({}));
  }

  /**
   * Queries the metering data of the edge private network (EPN).
   * 
   * @param request - DescribeEpnMeasurementDataRequest
   * @returns DescribeEpnMeasurementDataResponse
   */
  async describeEpnMeasurementData(request: $_model.DescribeEpnMeasurementDataRequest): Promise<$_model.DescribeEpnMeasurementDataResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeEpnMeasurementDataWithOptions(request, runtime);
  }

  /**
   * Queries the export result of an image.
   * 
   * @remarks
   * - to query information about all custom images in your account. The information include the image properties, image export status, and the Object Storage Service (OSS) download links.
   * - Empty strings are returned for images that are not exported.
   * - The download links may become invalid if you delete objects in OSS.
   * 
   * @param request - DescribeExportImageInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeExportImageInfoResponse
   */
  async describeExportImageInfoWithOptions(request: $_model.DescribeExportImageInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeExportImageInfoResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.imageId)) {
      query["ImageId"] = request.imageId;
    }

    if (!$dara.isNull(request.imageName)) {
      query["ImageName"] = request.imageName;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeExportImageInfo",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeExportImageInfoResponse>(await this.callApi(params, req, runtime), new $_model.DescribeExportImageInfoResponse({}));
  }

  /**
   * Queries the export result of an image.
   * 
   * @remarks
   * - to query information about all custom images in your account. The information include the image properties, image export status, and the Object Storage Service (OSS) download links.
   * - Empty strings are returned for images that are not exported.
   * - The download links may become invalid if you delete objects in OSS.
   * 
   * @param request - DescribeExportImageInfoRequest
   * @returns DescribeExportImageInfoResponse
   */
  async describeExportImageInfo(request: $_model.DescribeExportImageInfoRequest): Promise<$_model.DescribeExportImageInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeExportImageInfoWithOptions(request, runtime);
  }

  /**
   * Queries the export status of an image.
   * 
   * @param request - DescribeExportImageStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeExportImageStatusResponse
   */
  async describeExportImageStatusWithOptions(request: $_model.DescribeExportImageStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeExportImageStatusResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.imageId)) {
      query["ImageId"] = request.imageId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeExportImageStatus",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeExportImageStatusResponse>(await this.callApi(params, req, runtime), new $_model.DescribeExportImageStatusResponse({}));
  }

  /**
   * Queries the export status of an image.
   * 
   * @param request - DescribeExportImageStatusRequest
   * @returns DescribeExportImageStatusResponse
   */
  async describeExportImageStatus(request: $_model.DescribeExportImageStatusRequest): Promise<$_model.DescribeExportImageStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeExportImageStatusWithOptions(request, runtime);
  }

  /**
   * Invokes DescribeFileSystems to query the system info of NAS file systems.
   * 
   * @param request - DescribeFileSystemsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeFileSystemsResponse
   */
  async describeFileSystemsWithOptions(request: $_model.DescribeFileSystemsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeFileSystemsResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeFileSystems",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeFileSystemsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeFileSystemsResponse({}));
  }

  /**
   * Invokes DescribeFileSystems to query the system info of NAS file systems.
   * 
   * @param request - DescribeFileSystemsRequest
   * @returns DescribeFileSystemsResponse
   */
  async describeFileSystems(request: $_model.DescribeFileSystemsRequest): Promise<$_model.DescribeFileSystemsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeFileSystemsWithOptions(request, runtime);
  }

  /**
   * Invokes DescribeForwardEntryAttribute to query the details of a specified DNAT rule.
   * 
   * @param request - DescribeForwardEntryAttributeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeForwardEntryAttributeResponse
   */
  async describeForwardEntryAttributeWithOptions(request: $_model.DescribeForwardEntryAttributeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeForwardEntryAttributeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.forwardEntryId)) {
      query["ForwardEntryId"] = request.forwardEntryId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeForwardEntryAttribute",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeForwardEntryAttributeResponse>(await this.callApi(params, req, runtime), new $_model.DescribeForwardEntryAttributeResponse({}));
  }

  /**
   * Invokes DescribeForwardEntryAttribute to query the details of a specified DNAT rule.
   * 
   * @param request - DescribeForwardEntryAttributeRequest
   * @returns DescribeForwardEntryAttributeResponse
   */
  async describeForwardEntryAttribute(request: $_model.DescribeForwardEntryAttributeRequest): Promise<$_model.DescribeForwardEntryAttributeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeForwardEntryAttributeWithOptions(request, runtime);
  }

  /**
   * Queries created DNAT entries.
   * 
   * @param request - DescribeForwardTableEntriesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeForwardTableEntriesResponse
   */
  async describeForwardTableEntriesWithOptions(request: $_model.DescribeForwardTableEntriesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeForwardTableEntriesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.externalIp)) {
      query["ExternalIp"] = request.externalIp;
    }

    if (!$dara.isNull(request.forwardEntryId)) {
      query["ForwardEntryId"] = request.forwardEntryId;
    }

    if (!$dara.isNull(request.forwardEntryName)) {
      query["ForwardEntryName"] = request.forwardEntryName;
    }

    if (!$dara.isNull(request.internalIp)) {
      query["InternalIp"] = request.internalIp;
    }

    if (!$dara.isNull(request.ipProtocol)) {
      query["IpProtocol"] = request.ipProtocol;
    }

    if (!$dara.isNull(request.natGatewayId)) {
      query["NatGatewayId"] = request.natGatewayId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeForwardTableEntries",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeForwardTableEntriesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeForwardTableEntriesResponse({}));
  }

  /**
   * Queries created DNAT entries.
   * 
   * @param request - DescribeForwardTableEntriesRequest
   * @returns DescribeForwardTableEntriesResponse
   */
  async describeForwardTableEntries(request: $_model.DescribeForwardTableEntriesRequest): Promise<$_model.DescribeForwardTableEntriesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeForwardTableEntriesWithOptions(request, runtime);
  }

  /**
   * Queries high-availability virtual IP addresses (HaVips).
   * 
   * @param request - DescribeHaVipsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeHaVipsResponse
   */
  async describeHaVipsWithOptions(request: $_model.DescribeHaVipsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeHaVipsResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeHaVips",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeHaVipsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeHaVipsResponse({}));
  }

  /**
   * Queries high-availability virtual IP addresses (HaVips).
   * 
   * @param request - DescribeHaVipsRequest
   * @returns DescribeHaVipsResponse
   */
  async describeHaVips(request: $_model.DescribeHaVipsRequest): Promise<$_model.DescribeHaVipsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeHaVipsWithOptions(request, runtime);
  }

  /**
   * Queries system event information.
   * 
   * @remarks
   * - You must specify at least one event type in EventTypes. Multiple event types can be queried simultaneously.
   * 
   * @param tmpReq - DescribeHistoryEventsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeHistoryEventsResponse
   */
  async describeHistoryEventsWithOptions(tmpReq: $_model.DescribeHistoryEventsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeHistoryEventsResponse> {
    tmpReq.validate();
    let request = new $_model.DescribeHistoryEventsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.eventLevels)) {
      request.eventLevelsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.eventLevels, "EventLevels", "simple");
    }

    if (!$dara.isNull(tmpReq.eventStatus)) {
      request.eventStatusShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.eventStatus, "EventStatus", "simple");
    }

    if (!$dara.isNull(tmpReq.eventTypes)) {
      request.eventTypesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.eventTypes, "EventTypes", "simple");
    }

    if (!$dara.isNull(tmpReq.resourceIds)) {
      request.resourceIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.resourceIds, "ResourceIds", "simple");
    }

    let query = { };
    if (!$dara.isNull(request.eventLevelsShrink)) {
      query["EventLevels"] = request.eventLevelsShrink;
    }

    if (!$dara.isNull(request.eventStatusShrink)) {
      query["EventStatus"] = request.eventStatusShrink;
    }

    if (!$dara.isNull(request.eventTypesShrink)) {
      query["EventTypes"] = request.eventTypesShrink;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.resourceIdsShrink)) {
      query["ResourceIds"] = request.resourceIdsShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeHistoryEvents",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeHistoryEventsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeHistoryEventsResponse({}));
  }

  /**
   * Queries system event information.
   * 
   * @remarks
   * - You must specify at least one event type in EventTypes. Multiple event types can be queried simultaneously.
   * 
   * @param request - DescribeHistoryEventsRequest
   * @returns DescribeHistoryEventsResponse
   */
  async describeHistoryEvents(request: $_model.DescribeHistoryEventsRequest): Promise<$_model.DescribeHistoryEventsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeHistoryEventsWithOptions(request, runtime);
  }

  /**
   * Queries available image resources.
   * 
   * @param request - DescribeImageInfosRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeImageInfosResponse
   */
  async describeImageInfosWithOptions(request: $_model.DescribeImageInfosRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeImageInfosResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.osType)) {
      query["OsType"] = request.osType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeImageInfos",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeImageInfosResponse>(await this.callApi(params, req, runtime), new $_model.DescribeImageInfosResponse({}));
  }

  /**
   * Queries available image resources.
   * 
   * @param request - DescribeImageInfosRequest
   * @returns DescribeImageInfosResponse
   */
  async describeImageInfos(request: $_model.DescribeImageInfosRequest): Promise<$_model.DescribeImageInfosResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeImageInfosWithOptions(request, runtime);
  }

  /**
   * Queries the accounts with which you share an image specified by the ImageId parameter.
   * 
   * @param request - DescribeImageSharePermissionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeImageSharePermissionResponse
   */
  async describeImageSharePermissionWithOptions(request: $_model.DescribeImageSharePermissionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeImageSharePermissionResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.aliyunId)) {
      query["AliyunId"] = request.aliyunId;
    }

    if (!$dara.isNull(request.imageId)) {
      query["ImageId"] = request.imageId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeImageSharePermission",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeImageSharePermissionResponse>(await this.callApi(params, req, runtime), new $_model.DescribeImageSharePermissionResponse({}));
  }

  /**
   * Queries the accounts with which you share an image specified by the ImageId parameter.
   * 
   * @param request - DescribeImageSharePermissionRequest
   * @returns DescribeImageSharePermissionResponse
   */
  async describeImageSharePermission(request: $_model.DescribeImageSharePermissionRequest): Promise<$_model.DescribeImageSharePermissionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeImageSharePermissionWithOptions(request, runtime);
  }

  /**
   * Queries the image resources that you can use.
   * 
   * @param request - DescribeImagesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeImagesResponse
   */
  async describeImagesWithOptions(request: $_model.DescribeImagesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeImagesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ensRegionId)) {
      query["EnsRegionId"] = request.ensRegionId;
    }

    if (!$dara.isNull(request.imageId)) {
      query["ImageId"] = request.imageId;
    }

    if (!$dara.isNull(request.imageName)) {
      query["ImageName"] = request.imageName;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.snapshotId)) {
      query["SnapshotId"] = request.snapshotId;
    }

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeImages",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeImagesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeImagesResponse({}));
  }

  /**
   * Queries the image resources that you can use.
   * 
   * @param request - DescribeImagesRequest
   * @returns DescribeImagesResponse
   */
  async describeImages(request: $_model.DescribeImagesRequest): Promise<$_model.DescribeImagesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeImagesWithOptions(request, runtime);
  }

  /**
   * Queries the auto-renewal information of instances.
   * 
   * @param request - DescribeInstanceAutoRenewAttributeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeInstanceAutoRenewAttributeResponse
   */
  async describeInstanceAutoRenewAttributeWithOptions(request: $_model.DescribeInstanceAutoRenewAttributeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeInstanceAutoRenewAttributeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceIds)) {
      query["InstanceIds"] = request.instanceIds;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeInstanceAutoRenewAttribute",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeInstanceAutoRenewAttributeResponse>(await this.callApi(params, req, runtime), new $_model.DescribeInstanceAutoRenewAttributeResponse({}));
  }

  /**
   * Queries the auto-renewal information of instances.
   * 
   * @param request - DescribeInstanceAutoRenewAttributeRequest
   * @returns DescribeInstanceAutoRenewAttributeResponse
   */
  async describeInstanceAutoRenewAttribute(request: $_model.DescribeInstanceAutoRenewAttributeRequest): Promise<$_model.DescribeInstanceAutoRenewAttributeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeInstanceAutoRenewAttributeWithOptions(request, runtime);
  }

  /**
   * Queries the bandwidth details of an instance at a 5-minute granularity.
   * 
   * @remarks
   * - Request parameters act as filters and are combined with the logical AND operator. If a parameter is empty, the filter does not take effect. However, if the InstanceIds parameter is an empty JSON array, the filter is considered valid and an empty result is returned.
   * 
   * @param request - DescribeInstanceBandwidthDetailRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeInstanceBandwidthDetailResponse
   */
  async describeInstanceBandwidthDetailWithOptions(request: $_model.DescribeInstanceBandwidthDetailRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeInstanceBandwidthDetailResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeInstanceBandwidthDetail",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeInstanceBandwidthDetailResponse>(await this.callApi(params, req, runtime), new $_model.DescribeInstanceBandwidthDetailResponse({}));
  }

  /**
   * Queries the bandwidth details of an instance at a 5-minute granularity.
   * 
   * @remarks
   * - Request parameters act as filters and are combined with the logical AND operator. If a parameter is empty, the filter does not take effect. However, if the InstanceIds parameter is an empty JSON array, the filter is considered valid and an empty result is returned.
   * 
   * @param request - DescribeInstanceBandwidthDetailRequest
   * @returns DescribeInstanceBandwidthDetailResponse
   */
  async describeInstanceBandwidthDetail(request: $_model.DescribeInstanceBandwidthDetailRequest): Promise<$_model.DescribeInstanceBandwidthDetailResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeInstanceBandwidthDetailWithOptions(request, runtime);
  }

  /**
   * Queries the boot configuration. Only heterogeneous instances (PCFarm bare metal instances) are supported.
   * 
   * @remarks
   * Queries the boot configuration. This operation is supported only for heterogeneous instances (PCFarm bare metal instances).
   * 
   * @param request - DescribeInstanceBootConfigurationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeInstanceBootConfigurationResponse
   */
  async describeInstanceBootConfigurationWithOptions(request: $_model.DescribeInstanceBootConfigurationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeInstanceBootConfigurationResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.bootSet)) {
      query["BootSet"] = request.bootSet;
    }

    if (!$dara.isNull(request.bootType)) {
      query["BootType"] = request.bootType;
    }

    if (!$dara.isNull(request.diskSet)) {
      query["DiskSet"] = request.diskSet;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeInstanceBootConfiguration",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeInstanceBootConfigurationResponse>(await this.callApi(params, req, runtime), new $_model.DescribeInstanceBootConfigurationResponse({}));
  }

  /**
   * Queries the boot configuration. Only heterogeneous instances (PCFarm bare metal instances) are supported.
   * 
   * @remarks
   * Queries the boot configuration. This operation is supported only for heterogeneous instances (PCFarm bare metal instances).
   * 
   * @param request - DescribeInstanceBootConfigurationRequest
   * @returns DescribeInstanceBootConfigurationResponse
   */
  async describeInstanceBootConfiguration(request: $_model.DescribeInstanceBootConfigurationRequest): Promise<$_model.DescribeInstanceBootConfigurationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeInstanceBootConfigurationWithOptions(request, runtime);
  }

  /**
   * Queries the CPU and memory usage of an instance.
   * 
   * @param request - DescribeInstanceMonitorDataRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeInstanceMonitorDataResponse
   */
  async describeInstanceMonitorDataWithOptions(request: $_model.DescribeInstanceMonitorDataRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeInstanceMonitorDataResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.period)) {
      query["Period"] = request.period;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeInstanceMonitorData",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeInstanceMonitorDataResponse>(await this.callApi(params, req, runtime), new $_model.DescribeInstanceMonitorDataResponse({}));
  }

  /**
   * Queries the CPU and memory usage of an instance.
   * 
   * @param request - DescribeInstanceMonitorDataRequest
   * @returns DescribeInstanceMonitorDataResponse
   */
  async describeInstanceMonitorData(request: $_model.DescribeInstanceMonitorDataRequest): Promise<$_model.DescribeInstanceMonitorDataResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeInstanceMonitorDataWithOptions(request, runtime);
  }

  /**
   * Queries the mount status of SDGs under a specified AIC instance.
   * 
   * @param tmpReq - DescribeInstanceSDGStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeInstanceSDGStatusResponse
   */
  async describeInstanceSDGStatusWithOptions(tmpReq: $_model.DescribeInstanceSDGStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeInstanceSDGStatusResponse> {
    tmpReq.validate();
    let request = new $_model.DescribeInstanceSDGStatusShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.SDGIds)) {
      request.SDGIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.SDGIds, "SDGIds", "json");
    }

    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeInstanceSDGStatus",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeInstanceSDGStatusResponse>(await this.callApi(params, req, runtime), new $_model.DescribeInstanceSDGStatusResponse({}));
  }

  /**
   * Queries the mount status of SDGs under a specified AIC instance.
   * 
   * @param request - DescribeInstanceSDGStatusRequest
   * @returns DescribeInstanceSDGStatusResponse
   */
  async describeInstanceSDGStatus(request: $_model.DescribeInstanceSDGStatusRequest): Promise<$_model.DescribeInstanceSDGStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeInstanceSDGStatusWithOptions(request, runtime);
  }

  /**
   * Queries the instance specifications that you can purchase.
   * 
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeInstanceSpecResponse
   */
  async describeInstanceSpecWithOptions(runtime: $dara.RuntimeOptions): Promise<$_model.DescribeInstanceSpecResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "DescribeInstanceSpec",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeInstanceSpecResponse>(await this.callApi(params, req, runtime), new $_model.DescribeInstanceSpecResponse({}));
  }

  /**
   * Queries the instance specifications that you can purchase.
   * @returns DescribeInstanceSpecResponse
   */
  async describeInstanceSpec(): Promise<$_model.DescribeInstanceSpecResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeInstanceSpecWithOptions(runtime);
  }

  /**
   * Queries the list of instance types.
   * 
   * @param request - DescribeInstanceTypesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeInstanceTypesResponse
   */
  async describeInstanceTypesWithOptions(request: $_model.DescribeInstanceTypesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeInstanceTypesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceType)) {
      query["InstanceType"] = request.instanceType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeInstanceTypes",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeInstanceTypesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeInstanceTypesResponse({}));
  }

  /**
   * Queries the list of instance types.
   * 
   * @param request - DescribeInstanceTypesRequest
   * @returns DescribeInstanceTypesResponse
   */
  async describeInstanceTypes(request: $_model.DescribeInstanceTypesRequest): Promise<$_model.DescribeInstanceTypesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeInstanceTypesWithOptions(request, runtime);
  }

  /**
   * Queries the web management terminal URL of an ENS instance.
   * 
   * @param request - DescribeInstanceVncUrlRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeInstanceVncUrlResponse
   */
  async describeInstanceVncUrlWithOptions(request: $_model.DescribeInstanceVncUrlRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeInstanceVncUrlResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeInstanceVncUrl",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeInstanceVncUrlResponse>(await this.callApi(params, req, runtime), new $_model.DescribeInstanceVncUrlResponse({}));
  }

  /**
   * Queries the web management terminal URL of an ENS instance.
   * 
   * @param request - DescribeInstanceVncUrlRequest
   * @returns DescribeInstanceVncUrlResponse
   */
  async describeInstanceVncUrl(request: $_model.DescribeInstanceVncUrlRequest): Promise<$_model.DescribeInstanceVncUrlResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeInstanceVncUrlWithOptions(request, runtime);
  }

  /**
   * Queries the details of one or more instances.
   * 
   * @remarks
   * - API rate limit: 800 calls per second.
   * - Per-user rate limit: 100 calls per second.
   * - Request parameters act as filters and are combined with the logical AND operator. If a parameter is left empty, the filter does not take effect. However, if the InstanceIds parameter is an empty JSON array, the filter is considered valid and an empty result is returned.
   * 
   * @param tmpReq - DescribeInstancesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeInstancesResponse
   */
  async describeInstancesWithOptions(tmpReq: $_model.DescribeInstancesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeInstancesResponse> {
    tmpReq.validate();
    let request = new $_model.DescribeInstancesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.eipAddresses)) {
      request.eipAddressesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.eipAddresses, "EipAddresses", "json");
    }

    if (!$dara.isNull(tmpReq.serviceStatus)) {
      request.serviceStatusShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.serviceStatus, "ServiceStatus", "json");
    }

    if (!$dara.isNull(tmpReq.tags)) {
      request.tagsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.tags, "Tags", "json");
    }

    let query = { };
    if (!$dara.isNull(request.eipAddressesShrink)) {
      query["EipAddresses"] = request.eipAddressesShrink;
    }

    if (!$dara.isNull(request.ensRegionId)) {
      query["EnsRegionId"] = request.ensRegionId;
    }

    if (!$dara.isNull(request.ensRegionIds)) {
      query["EnsRegionIds"] = request.ensRegionIds;
    }

    if (!$dara.isNull(request.ensServiceId)) {
      query["EnsServiceId"] = request.ensServiceId;
    }

    if (!$dara.isNull(request.imageId)) {
      query["ImageId"] = request.imageId;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.instanceIds)) {
      query["InstanceIds"] = request.instanceIds;
    }

    if (!$dara.isNull(request.instanceName)) {
      query["InstanceName"] = request.instanceName;
    }

    if (!$dara.isNull(request.instanceResourceType)) {
      query["InstanceResourceType"] = request.instanceResourceType;
    }

    if (!$dara.isNull(request.instanceType)) {
      query["InstanceType"] = request.instanceType;
    }

    if (!$dara.isNull(request.intranetIp)) {
      query["IntranetIp"] = request.intranetIp;
    }

    if (!$dara.isNull(request.networkId)) {
      query["NetworkId"] = request.networkId;
    }

    if (!$dara.isNull(request.orderByParams)) {
      query["OrderByParams"] = request.orderByParams;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.searchKey)) {
      query["SearchKey"] = request.searchKey;
    }

    if (!$dara.isNull(request.securityGroupId)) {
      query["SecurityGroupId"] = request.securityGroupId;
    }

    if (!$dara.isNull(request.serviceStatusShrink)) {
      query["ServiceStatus"] = request.serviceStatusShrink;
    }

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    if (!$dara.isNull(request.tagsShrink)) {
      query["Tags"] = request.tagsShrink;
    }

    if (!$dara.isNull(request.vSwitchId)) {
      query["VSwitchId"] = request.vSwitchId;
    }

    if (!$dara.isNull(request.vpdId)) {
      query["VpdId"] = request.vpdId;
    }

    if (!$dara.isNull(request.vpdVSwitchId)) {
      query["VpdVSwitchId"] = request.vpdVSwitchId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeInstances",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeInstancesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeInstancesResponse({}));
  }

  /**
   * Queries the details of one or more instances.
   * 
   * @remarks
   * - API rate limit: 800 calls per second.
   * - Per-user rate limit: 100 calls per second.
   * - Request parameters act as filters and are combined with the logical AND operator. If a parameter is left empty, the filter does not take effect. However, if the InstanceIds parameter is an empty JSON array, the filter is considered valid and an empty result is returned.
   * 
   * @param request - DescribeInstancesRequest
   * @returns DescribeInstancesResponse
   */
  async describeInstances(request: $_model.DescribeInstancesRequest): Promise<$_model.DescribeInstancesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeInstancesWithOptions(request, runtime);
  }

  /**
   * Queries one or more key pairs.
   * 
   * @param request - DescribeKeyPairsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeKeyPairsResponse
   */
  async describeKeyPairsWithOptions(request: $_model.DescribeKeyPairsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeKeyPairsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.keyPairId)) {
      query["KeyPairId"] = request.keyPairId;
    }

    if (!$dara.isNull(request.keyPairName)) {
      query["KeyPairName"] = request.keyPairName;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeKeyPairs",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeKeyPairsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeKeyPairsResponse({}));
  }

  /**
   * Queries one or more key pairs.
   * 
   * @param request - DescribeKeyPairsRequest
   * @returns DescribeKeyPairsResponse
   */
  async describeKeyPairs(request: $_model.DescribeKeyPairsRequest): Promise<$_model.DescribeKeyPairsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeKeyPairsWithOptions(request, runtime);
  }

  /**
   * Invokes the DescribeLoadBalancerAttribute operation to query the details of a specified load balancing instance.
   * 
   * @remarks
   * - API call rate: 100 calls per second.
   * - API call rate per user: 10 calls per second.
   * 
   * @param request - DescribeLoadBalancerAttributeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeLoadBalancerAttributeResponse
   */
  async describeLoadBalancerAttributeWithOptions(request: $_model.DescribeLoadBalancerAttributeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeLoadBalancerAttributeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.loadBalancerId)) {
      query["LoadBalancerId"] = request.loadBalancerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeLoadBalancerAttribute",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeLoadBalancerAttributeResponse>(await this.callApi(params, req, runtime), new $_model.DescribeLoadBalancerAttributeResponse({}));
  }

  /**
   * Invokes the DescribeLoadBalancerAttribute operation to query the details of a specified load balancing instance.
   * 
   * @remarks
   * - API call rate: 100 calls per second.
   * - API call rate per user: 10 calls per second.
   * 
   * @param request - DescribeLoadBalancerAttributeRequest
   * @returns DescribeLoadBalancerAttributeResponse
   */
  async describeLoadBalancerAttribute(request: $_model.DescribeLoadBalancerAttributeRequest): Promise<$_model.DescribeLoadBalancerAttributeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeLoadBalancerAttributeWithOptions(request, runtime);
  }

  /**
   * Queries the configurations of an HTTP listener.
   * 
   * @remarks
   * - API call rate: 100 calls per second.
   * - Call rate per user: 10 calls per second.
   * 
   * @param request - DescribeLoadBalancerHTTPListenerAttributeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeLoadBalancerHTTPListenerAttributeResponse
   */
  async describeLoadBalancerHTTPListenerAttributeWithOptions(request: $_model.DescribeLoadBalancerHTTPListenerAttributeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeLoadBalancerHTTPListenerAttributeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.listenerPort)) {
      query["ListenerPort"] = request.listenerPort;
    }

    if (!$dara.isNull(request.loadBalancerId)) {
      query["LoadBalancerId"] = request.loadBalancerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeLoadBalancerHTTPListenerAttribute",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeLoadBalancerHTTPListenerAttributeResponse>(await this.callApi(params, req, runtime), new $_model.DescribeLoadBalancerHTTPListenerAttributeResponse({}));
  }

  /**
   * Queries the configurations of an HTTP listener.
   * 
   * @remarks
   * - API call rate: 100 calls per second.
   * - Call rate per user: 10 calls per second.
   * 
   * @param request - DescribeLoadBalancerHTTPListenerAttributeRequest
   * @returns DescribeLoadBalancerHTTPListenerAttributeResponse
   */
  async describeLoadBalancerHTTPListenerAttribute(request: $_model.DescribeLoadBalancerHTTPListenerAttributeRequest): Promise<$_model.DescribeLoadBalancerHTTPListenerAttributeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeLoadBalancerHTTPListenerAttributeWithOptions(request, runtime);
  }

  /**
   * Queries the configurations of an HTTPS listener.
   * 
   * @remarks
   * - API call rate limit: 100 calls per second.
   * - Rate limit per user: 10 calls per second.
   * 
   * @param request - DescribeLoadBalancerHTTPSListenerAttributeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeLoadBalancerHTTPSListenerAttributeResponse
   */
  async describeLoadBalancerHTTPSListenerAttributeWithOptions(request: $_model.DescribeLoadBalancerHTTPSListenerAttributeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeLoadBalancerHTTPSListenerAttributeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.listenerPort)) {
      query["ListenerPort"] = request.listenerPort;
    }

    if (!$dara.isNull(request.loadBalancerId)) {
      query["LoadBalancerId"] = request.loadBalancerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeLoadBalancerHTTPSListenerAttribute",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeLoadBalancerHTTPSListenerAttributeResponse>(await this.callApi(params, req, runtime), new $_model.DescribeLoadBalancerHTTPSListenerAttributeResponse({}));
  }

  /**
   * Queries the configurations of an HTTPS listener.
   * 
   * @remarks
   * - API call rate limit: 100 calls per second.
   * - Rate limit per user: 10 calls per second.
   * 
   * @param request - DescribeLoadBalancerHTTPSListenerAttributeRequest
   * @returns DescribeLoadBalancerHTTPSListenerAttributeResponse
   */
  async describeLoadBalancerHTTPSListenerAttribute(request: $_model.DescribeLoadBalancerHTTPSListenerAttributeRequest): Promise<$_model.DescribeLoadBalancerHTTPSListenerAttributeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeLoadBalancerHTTPSListenerAttributeWithOptions(request, runtime);
  }

  /**
   * Queries Layer 4 listener monitoring data for a load balancer.
   * 
   * @remarks
   * - API call rate limit: 100 calls per second.
   * - Call rate limit per user: 10 calls per second.
   * 
   * @param request - DescribeLoadBalancerListenMonitorRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeLoadBalancerListenMonitorResponse
   */
  async describeLoadBalancerListenMonitorWithOptions(request: $_model.DescribeLoadBalancerListenMonitorRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeLoadBalancerListenMonitorResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeLoadBalancerListenMonitor",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeLoadBalancerListenMonitorResponse>(await this.callApi(params, req, runtime), new $_model.DescribeLoadBalancerListenMonitorResponse({}));
  }

  /**
   * Queries Layer 4 listener monitoring data for a load balancer.
   * 
   * @remarks
   * - API call rate limit: 100 calls per second.
   * - Call rate limit per user: 10 calls per second.
   * 
   * @param request - DescribeLoadBalancerListenMonitorRequest
   * @returns DescribeLoadBalancerListenMonitorResponse
   */
  async describeLoadBalancerListenMonitor(request: $_model.DescribeLoadBalancerListenMonitorRequest): Promise<$_model.DescribeLoadBalancerListenMonitorResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeLoadBalancerListenMonitorWithOptions(request, runtime);
  }

  /**
   * Invokes DescribeLoadBalancerListeners to query the listeners of a load balancing instance.
   * 
   * @param request - DescribeLoadBalancerListenersRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeLoadBalancerListenersResponse
   */
  async describeLoadBalancerListenersWithOptions(request: $_model.DescribeLoadBalancerListenersRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeLoadBalancerListenersResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.listenerPort)) {
      query["ListenerPort"] = request.listenerPort;
    }

    if (!$dara.isNull(request.loadBalancerId)) {
      query["LoadBalancerId"] = request.loadBalancerId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeLoadBalancerListeners",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeLoadBalancerListenersResponse>(await this.callApi(params, req, runtime), new $_model.DescribeLoadBalancerListenersResponse({}));
  }

  /**
   * Invokes DescribeLoadBalancerListeners to query the listeners of a load balancing instance.
   * 
   * @param request - DescribeLoadBalancerListenersRequest
   * @returns DescribeLoadBalancerListenersResponse
   */
  async describeLoadBalancerListeners(request: $_model.DescribeLoadBalancerListenersRequest): Promise<$_model.DescribeLoadBalancerListenersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeLoadBalancerListenersWithOptions(request, runtime);
  }

  /**
   * Invokes DescribeLoadBalancerSpec to query load balancing specifications.
   * 
   * @param request - DescribeLoadBalancerSpecRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeLoadBalancerSpecResponse
   */
  async describeLoadBalancerSpecWithOptions(request: $_model.DescribeLoadBalancerSpecRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeLoadBalancerSpecResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeLoadBalancerSpec",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeLoadBalancerSpecResponse>(await this.callApi(params, req, runtime), new $_model.DescribeLoadBalancerSpecResponse({}));
  }

  /**
   * Invokes DescribeLoadBalancerSpec to query load balancing specifications.
   * 
   * @param request - DescribeLoadBalancerSpecRequest
   * @returns DescribeLoadBalancerSpecResponse
   */
  async describeLoadBalancerSpec(request: $_model.DescribeLoadBalancerSpecRequest): Promise<$_model.DescribeLoadBalancerSpecResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeLoadBalancerSpecWithOptions(request, runtime);
  }

  /**
   * Queries the configuration of a TCP listener.
   * 
   * @remarks
   * - API call rate: 100 calls per second.
   * - Per-user call rate: 10 calls per second.
   * 
   * @param request - DescribeLoadBalancerTCPListenerAttributeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeLoadBalancerTCPListenerAttributeResponse
   */
  async describeLoadBalancerTCPListenerAttributeWithOptions(request: $_model.DescribeLoadBalancerTCPListenerAttributeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeLoadBalancerTCPListenerAttributeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.listenerPort)) {
      query["ListenerPort"] = request.listenerPort;
    }

    if (!$dara.isNull(request.loadBalancerId)) {
      query["LoadBalancerId"] = request.loadBalancerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeLoadBalancerTCPListenerAttribute",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeLoadBalancerTCPListenerAttributeResponse>(await this.callApi(params, req, runtime), new $_model.DescribeLoadBalancerTCPListenerAttributeResponse({}));
  }

  /**
   * Queries the configuration of a TCP listener.
   * 
   * @remarks
   * - API call rate: 100 calls per second.
   * - Per-user call rate: 10 calls per second.
   * 
   * @param request - DescribeLoadBalancerTCPListenerAttributeRequest
   * @returns DescribeLoadBalancerTCPListenerAttributeResponse
   */
  async describeLoadBalancerTCPListenerAttribute(request: $_model.DescribeLoadBalancerTCPListenerAttributeRequest): Promise<$_model.DescribeLoadBalancerTCPListenerAttributeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeLoadBalancerTCPListenerAttributeWithOptions(request, runtime);
  }

  /**
   * Queries the configuration of a UDP listener.
   * 
   * @remarks
   * - API call rate limit: 100 calls per second.
   * - Rate limit per user: 10 calls per second.
   * 
   * @param request - DescribeLoadBalancerUDPListenerAttributeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeLoadBalancerUDPListenerAttributeResponse
   */
  async describeLoadBalancerUDPListenerAttributeWithOptions(request: $_model.DescribeLoadBalancerUDPListenerAttributeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeLoadBalancerUDPListenerAttributeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.listenerPort)) {
      query["ListenerPort"] = request.listenerPort;
    }

    if (!$dara.isNull(request.loadBalancerId)) {
      query["LoadBalancerId"] = request.loadBalancerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeLoadBalancerUDPListenerAttribute",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeLoadBalancerUDPListenerAttributeResponse>(await this.callApi(params, req, runtime), new $_model.DescribeLoadBalancerUDPListenerAttributeResponse({}));
  }

  /**
   * Queries the configuration of a UDP listener.
   * 
   * @remarks
   * - API call rate limit: 100 calls per second.
   * - Rate limit per user: 10 calls per second.
   * 
   * @param request - DescribeLoadBalancerUDPListenerAttributeRequest
   * @returns DescribeLoadBalancerUDPListenerAttributeResponse
   */
  async describeLoadBalancerUDPListenerAttribute(request: $_model.DescribeLoadBalancerUDPListenerAttributeRequest): Promise<$_model.DescribeLoadBalancerUDPListenerAttributeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeLoadBalancerUDPListenerAttributeWithOptions(request, runtime);
  }

  /**
   * Invokes DescribeLoadBalancers to query the list of created load balancing instances.
   * 
   * @remarks
   * - API rate limit: 100 calls per second.
   * - Rate limit per user: 10 calls per second.
   * 
   * @param request - DescribeLoadBalancersRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeLoadBalancersResponse
   */
  async describeLoadBalancersWithOptions(request: $_model.DescribeLoadBalancersRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeLoadBalancersResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeLoadBalancers",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeLoadBalancersResponse>(await this.callApi(params, req, runtime), new $_model.DescribeLoadBalancersResponse({}));
  }

  /**
   * Invokes DescribeLoadBalancers to query the list of created load balancing instances.
   * 
   * @remarks
   * - API rate limit: 100 calls per second.
   * - Rate limit per user: 10 calls per second.
   * 
   * @param request - DescribeLoadBalancersRequest
   * @returns DescribeLoadBalancersResponse
   */
  async describeLoadBalancers(request: $_model.DescribeLoadBalancersRequest): Promise<$_model.DescribeLoadBalancersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeLoadBalancersWithOptions(request, runtime);
  }

  /**
   * Retrieves user metering data.
   * 
   * @param request - DescribeMeasurementDataRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeMeasurementDataResponse
   */
  async describeMeasurementDataWithOptions(request: $_model.DescribeMeasurementDataRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeMeasurementDataResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.endDate)) {
      query["EndDate"] = request.endDate;
    }

    if (!$dara.isNull(request.startDate)) {
      query["StartDate"] = request.startDate;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeMeasurementData",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeMeasurementDataResponse>(await this.callApi(params, req, runtime), new $_model.DescribeMeasurementDataResponse({}));
  }

  /**
   * Retrieves user metering data.
   * 
   * @param request - DescribeMeasurementDataRequest
   * @returns DescribeMeasurementDataResponse
   */
  async describeMeasurementData(request: $_model.DescribeMeasurementDataRequest): Promise<$_model.DescribeMeasurementDataResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeMeasurementDataWithOptions(request, runtime);
  }

  /**
   * Queries the details of mount targets.
   * 
   * @param request - DescribeMountTargetsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeMountTargetsResponse
   */
  async describeMountTargetsWithOptions(request: $_model.DescribeMountTargetsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeMountTargetsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ensRegionId)) {
      query["EnsRegionId"] = request.ensRegionId;
    }

    if (!$dara.isNull(request.fileSystemId)) {
      query["FileSystemId"] = request.fileSystemId;
    }

    if (!$dara.isNull(request.mountTargetName)) {
      query["MountTargetName"] = request.mountTargetName;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeMountTargets",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeMountTargetsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeMountTargetsResponse({}));
  }

  /**
   * Queries the details of mount targets.
   * 
   * @param request - DescribeMountTargetsRequest
   * @returns DescribeMountTargetsResponse
   */
  async describeMountTargets(request: $_model.DescribeMountTargetsRequest): Promise<$_model.DescribeMountTargetsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeMountTargetsWithOptions(request, runtime);
  }

  /**
   * Queries the available resources for purchase when creating a NAS file system.
   * 
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeNASAvailableResourceInfoResponse
   */
  async describeNASAvailableResourceInfoWithOptions(runtime: $dara.RuntimeOptions): Promise<$_model.DescribeNASAvailableResourceInfoResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "DescribeNASAvailableResourceInfo",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeNASAvailableResourceInfoResponse>(await this.callApi(params, req, runtime), new $_model.DescribeNASAvailableResourceInfoResponse({}));
  }

  /**
   * Queries the available resources for purchase when creating a NAS file system.
   * @returns DescribeNASAvailableResourceInfoResponse
   */
  async describeNASAvailableResourceInfo(): Promise<$_model.DescribeNASAvailableResourceInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeNASAvailableResourceInfoWithOptions(runtime);
  }

  /**
   * 根据筛选条件获取指定NC属性和资源量信息
   * 
   * @param request - DescribeNCInformationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeNCInformationResponse
   */
  async describeNCInformationWithOptions(request: $_model.DescribeNCInformationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeNCInformationResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeNCInformation",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeNCInformationResponse>(await this.callApi(params, req, runtime), new $_model.DescribeNCInformationResponse({}));
  }

  /**
   * 根据筛选条件获取指定NC属性和资源量信息
   * 
   * @param request - DescribeNCInformationRequest
   * @returns DescribeNCInformationResponse
   */
  async describeNCInformation(request: $_model.DescribeNCInformationRequest): Promise<$_model.DescribeNCInformationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeNCInformationWithOptions(request, runtime);
  }

  /**
   * Invoke DescribeNatGateways to query created NAT Gateways.
   * 
   * @param request - DescribeNatGatewaysRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeNatGatewaysResponse
   */
  async describeNatGatewaysWithOptions(request: $_model.DescribeNatGatewaysRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeNatGatewaysResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeNatGateways",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeNatGatewaysResponse>(await this.callApi(params, req, runtime), new $_model.DescribeNatGatewaysResponse({}));
  }

  /**
   * Invoke DescribeNatGateways to query created NAT Gateways.
   * 
   * @param request - DescribeNatGatewaysRequest
   * @returns DescribeNatGatewaysResponse
   */
  async describeNatGateways(request: $_model.DescribeNatGatewaysRequest): Promise<$_model.DescribeNatGatewaysResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeNatGatewaysWithOptions(request, runtime);
  }

  /**
   * Queries created network ACLs.
   * 
   * @param request - DescribeNetworkAclsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeNetworkAclsResponse
   */
  async describeNetworkAclsWithOptions(request: $_model.DescribeNetworkAclsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeNetworkAclsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.networkAclId)) {
      query["NetworkAclId"] = request.networkAclId;
    }

    if (!$dara.isNull(request.networkAclName)) {
      query["NetworkAclName"] = request.networkAclName;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.resourceId)) {
      query["ResourceId"] = request.resourceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeNetworkAcls",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeNetworkAclsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeNetworkAclsResponse({}));
  }

  /**
   * Queries created network ACLs.
   * 
   * @param request - DescribeNetworkAclsRequest
   * @returns DescribeNetworkAclsResponse
   */
  async describeNetworkAcls(request: $_model.DescribeNetworkAclsRequest): Promise<$_model.DescribeNetworkAclsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeNetworkAclsWithOptions(request, runtime);
  }

  /**
   * Queries the configuration information of a specified network.
   * 
   * @remarks
   * - API call rate: 100 calls per second.
   * - Call rate per user: 10 calls per second.
   * 
   * @param request - DescribeNetworkAttributeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeNetworkAttributeResponse
   */
  async describeNetworkAttributeWithOptions(request: $_model.DescribeNetworkAttributeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeNetworkAttributeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.networkId)) {
      query["NetworkId"] = request.networkId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeNetworkAttribute",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeNetworkAttributeResponse>(await this.callApi(params, req, runtime), new $_model.DescribeNetworkAttributeResponse({}));
  }

  /**
   * Queries the configuration information of a specified network.
   * 
   * @remarks
   * - API call rate: 100 calls per second.
   * - Call rate per user: 10 calls per second.
   * 
   * @param request - DescribeNetworkAttributeRequest
   * @returns DescribeNetworkAttributeResponse
   */
  async describeNetworkAttribute(request: $_model.DescribeNetworkAttributeRequest): Promise<$_model.DescribeNetworkAttributeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeNetworkAttributeWithOptions(request, runtime);
  }

  /**
   * Queries a list of elastic network interfaces (ENIs).
   * 
   * @param request - DescribeNetworkInterfacesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeNetworkInterfacesResponse
   */
  async describeNetworkInterfacesWithOptions(request: $_model.DescribeNetworkInterfacesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeNetworkInterfacesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ensRegionId)) {
      query["EnsRegionId"] = request.ensRegionId;
    }

    if (!$dara.isNull(request.ensRegionIds)) {
      query["EnsRegionIds"] = request.ensRegionIds;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.ipv6Address)) {
      query["Ipv6Address"] = request.ipv6Address;
    }

    if (!$dara.isNull(request.networkId)) {
      query["NetworkId"] = request.networkId;
    }

    if (!$dara.isNull(request.networkInterfaceId)) {
      query["NetworkInterfaceId"] = request.networkInterfaceId;
    }

    if (!$dara.isNull(request.networkInterfaceIds)) {
      query["NetworkInterfaceIds"] = request.networkInterfaceIds;
    }

    if (!$dara.isNull(request.networkInterfaceName)) {
      query["NetworkInterfaceName"] = request.networkInterfaceName;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.primaryIpAddress)) {
      query["PrimaryIpAddress"] = request.primaryIpAddress;
    }

    if (!$dara.isNull(request.securityGroupId)) {
      query["SecurityGroupId"] = request.securityGroupId;
    }

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    if (!$dara.isNull(request.type)) {
      query["Type"] = request.type;
    }

    if (!$dara.isNull(request.vSwitchId)) {
      query["VSwitchId"] = request.vSwitchId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeNetworkInterfaces",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeNetworkInterfacesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeNetworkInterfacesResponse({}));
  }

  /**
   * Queries a list of elastic network interfaces (ENIs).
   * 
   * @param request - DescribeNetworkInterfacesRequest
   * @returns DescribeNetworkInterfacesResponse
   */
  async describeNetworkInterfaces(request: $_model.DescribeNetworkInterfacesRequest): Promise<$_model.DescribeNetworkInterfacesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeNetworkInterfacesWithOptions(request, runtime);
  }

  /**
   * Queries network peer connections.
   * 
   * @param request - DescribeNetworkPeerConnectionsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeNetworkPeerConnectionsResponse
   */
  async describeNetworkPeerConnectionsWithOptions(request: $_model.DescribeNetworkPeerConnectionsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeNetworkPeerConnectionsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ensRegionId)) {
      query["EnsRegionId"] = request.ensRegionId;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.networkIds)) {
      query["NetworkIds"] = request.networkIds;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeNetworkPeerConnections",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeNetworkPeerConnectionsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeNetworkPeerConnectionsResponse({}));
  }

  /**
   * Queries network peer connections.
   * 
   * @param request - DescribeNetworkPeerConnectionsRequest
   * @returns DescribeNetworkPeerConnectionsResponse
   */
  async describeNetworkPeerConnections(request: $_model.DescribeNetworkPeerConnectionsRequest): Promise<$_model.DescribeNetworkPeerConnectionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeNetworkPeerConnectionsWithOptions(request, runtime);
  }

  /**
   * Queries a list of networks.
   * 
   * @remarks
   * - API call rate: 100 calls per second.
   * - Call rate per user: 10 calls per second.
   * 
   * @param request - DescribeNetworksRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeNetworksResponse
   */
  async describeNetworksWithOptions(request: $_model.DescribeNetworksRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeNetworksResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ensRegionId)) {
      query["EnsRegionId"] = request.ensRegionId;
    }

    if (!$dara.isNull(request.ensRegionIds)) {
      query["EnsRegionIds"] = request.ensRegionIds;
    }

    if (!$dara.isNull(request.networkId)) {
      query["NetworkId"] = request.networkId;
    }

    if (!$dara.isNull(request.networkIds)) {
      query["NetworkIds"] = request.networkIds;
    }

    if (!$dara.isNull(request.networkName)) {
      query["NetworkName"] = request.networkName;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeNetworks",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeNetworksResponse>(await this.callApi(params, req, runtime), new $_model.DescribeNetworksResponse({}));
  }

  /**
   * Queries a list of networks.
   * 
   * @remarks
   * - API call rate: 100 calls per second.
   * - Call rate per user: 10 calls per second.
   * 
   * @param request - DescribeNetworksRequest
   * @returns DescribeNetworksResponse
   */
  async describeNetworks(request: $_model.DescribeNetworksRequest): Promise<$_model.DescribeNetworksResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeNetworksWithOptions(request, runtime);
  }

  /**
   * Queries the specifications of resources that can be purchased in subscription billing mode.
   * 
   * @param request - DescribePrePaidInstanceStockRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribePrePaidInstanceStockResponse
   */
  async describePrePaidInstanceStockWithOptions(request: $_model.DescribePrePaidInstanceStockRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribePrePaidInstanceStockResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.dataDiskSize)) {
      query["DataDiskSize"] = request.dataDiskSize;
    }

    if (!$dara.isNull(request.ensRegionId)) {
      query["EnsRegionId"] = request.ensRegionId;
    }

    if (!$dara.isNull(request.instanceSpec)) {
      query["InstanceSpec"] = request.instanceSpec;
    }

    if (!$dara.isNull(request.systemDiskSize)) {
      query["SystemDiskSize"] = request.systemDiskSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribePrePaidInstanceStock",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribePrePaidInstanceStockResponse>(await this.callApi(params, req, runtime), new $_model.DescribePrePaidInstanceStockResponse({}));
  }

  /**
   * Queries the specifications of resources that can be purchased in subscription billing mode.
   * 
   * @param request - DescribePrePaidInstanceStockRequest
   * @returns DescribePrePaidInstanceStockResponse
   */
  async describePrePaidInstanceStock(request: $_model.DescribePrePaidInstanceStockRequest): Promise<$_model.DescribePrePaidInstanceStockResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describePrePaidInstanceStockWithOptions(request, runtime);
  }

  /**
   * Queries the latest prices of Edge Node Service (ENS) resources.
   * 
   * @param tmpReq - DescribePriceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribePriceResponse
   */
  async describePriceWithOptions(tmpReq: $_model.DescribePriceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribePriceResponse> {
    tmpReq.validate();
    let request = new $_model.DescribePriceShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.dataDisks)) {
      request.dataDisksShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.dataDisks, "DataDisks", "json");
    }

    let query = { };
    if (!$dara.isNull(request.dataDisksShrink)) {
      query["DataDisks"] = request.dataDisksShrink;
    }

    if (!$dara.isNull(request.ensRegionId)) {
      query["EnsRegionId"] = request.ensRegionId;
    }

    if (!$dara.isNull(request.instanceType)) {
      query["InstanceType"] = request.instanceType;
    }

    if (!$dara.isNull(request.internetChargeType)) {
      query["InternetChargeType"] = request.internetChargeType;
    }

    if (!$dara.isNull(request.period)) {
      query["Period"] = request.period;
    }

    if (!$dara.isNull(request.periodUnit)) {
      query["PeriodUnit"] = request.periodUnit;
    }

    if (!$dara.isNull(request.quantity)) {
      query["Quantity"] = request.quantity;
    }

    if (!$dara.isNull(request.dataDisk)) {
      query["DataDisk"] = request.dataDisk;
    }

    if (!$dara.isNull(request.systemDisk)) {
      query["SystemDisk"] = request.systemDisk;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribePrice",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribePriceResponse>(await this.callApi(params, req, runtime), new $_model.DescribePriceResponse({}));
  }

  /**
   * Queries the latest prices of Edge Node Service (ENS) resources.
   * 
   * @param request - DescribePriceRequest
   * @returns DescribePriceResponse
   */
  async describePrice(request: $_model.DescribePriceRequest): Promise<$_model.DescribePriceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describePriceWithOptions(request, runtime);
  }

  /**
   * Queries the Internet Service Provider (ISP) information of an ENS edge node.
   * 
   * @param request - DescribeRegionIspsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeRegionIspsResponse
   */
  async describeRegionIspsWithOptions(request: $_model.DescribeRegionIspsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeRegionIspsResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeRegionIsps",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeRegionIspsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeRegionIspsResponse({}));
  }

  /**
   * Queries the Internet Service Provider (ISP) information of an ENS edge node.
   * 
   * @param request - DescribeRegionIspsRequest
   * @returns DescribeRegionIspsResponse
   */
  async describeRegionIsps(request: $_model.DescribeRegionIspsRequest): Promise<$_model.DescribeRegionIspsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeRegionIspsWithOptions(request, runtime);
  }

  /**
   * 获取区域节点资源量信息
   * 
   * @param request - DescribeRegionResourceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeRegionResourceResponse
   */
  async describeRegionResourceWithOptions(request: $_model.DescribeRegionResourceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeRegionResourceResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeRegionResource",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeRegionResourceResponse>(await this.callApi(params, req, runtime), new $_model.DescribeRegionResourceResponse({}));
  }

  /**
   * 获取区域节点资源量信息
   * 
   * @param request - DescribeRegionResourceRequest
   * @returns DescribeRegionResourceResponse
   */
  async describeRegionResource(request: $_model.DescribeRegionResourceRequest): Promise<$_model.DescribeRegionResourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeRegionResourceWithOptions(request, runtime);
  }

  /**
   * Queries the specifications of resources available for purchase.
   * 
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeReservedResourceResponse
   */
  async describeReservedResourceWithOptions(runtime: $dara.RuntimeOptions): Promise<$_model.DescribeReservedResourceResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "DescribeReservedResource",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeReservedResourceResponse>(await this.callApi(params, req, runtime), new $_model.DescribeReservedResourceResponse({}));
  }

  /**
   * Queries the specifications of resources available for purchase.
   * @returns DescribeReservedResourceResponse
   */
  async describeReservedResource(): Promise<$_model.DescribeReservedResourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeReservedResourceWithOptions(runtime);
  }

  /**
   * 获取资源状态变化时间线
   * 
   * @param request - DescribeResourceTimelineRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeResourceTimelineResponse
   */
  async describeResourceTimelineWithOptions(request: $_model.DescribeResourceTimelineRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeResourceTimelineResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeResourceTimeline",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeResourceTimelineResponse>(await this.callApi(params, req, runtime), new $_model.DescribeResourceTimelineResponse({}));
  }

  /**
   * 获取资源状态变化时间线
   * 
   * @param request - DescribeResourceTimelineRequest
   * @returns DescribeResourceTimelineResponse
   */
  async describeResourceTimeline(request: $_model.DescribeResourceTimelineRequest): Promise<$_model.DescribeResourceTimelineResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeResourceTimelineWithOptions(request, runtime);
  }

  /**
   * Queries the basic information of SDGs, including edge zone preload information.
   * 
   * @param tmpReq - DescribeSDGRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSDGResponse
   */
  async describeSDGWithOptions(tmpReq: $_model.DescribeSDGRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSDGResponse> {
    tmpReq.validate();
    let request = new $_model.DescribeSDGShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.SDGIds)) {
      request.SDGIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.SDGIds, "SDGIds", "json");
    }

    let query = { };
    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.SDGIdsShrink)) {
      query["SDGIds"] = request.SDGIdsShrink;
    }

    if (!$dara.isNull(request.sameDiskId)) {
      query["SameDiskId"] = request.sameDiskId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSDG",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSDGResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSDGResponse({}));
  }

  /**
   * Queries the basic information of SDGs, including edge zone preload information.
   * 
   * @param request - DescribeSDGRequest
   * @returns DescribeSDGResponse
   */
  async describeSDG(request: $_model.DescribeSDGRequest): Promise<$_model.DescribeSDGResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSDGWithOptions(request, runtime);
  }

  /**
   * Queries the deployment status of an SDG.
   * 
   * @param tmpReq - DescribeSDGDeploymentStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSDGDeploymentStatusResponse
   */
  async describeSDGDeploymentStatusWithOptions(tmpReq: $_model.DescribeSDGDeploymentStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSDGDeploymentStatusResponse> {
    tmpReq.validate();
    let request = new $_model.DescribeSDGDeploymentStatusShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.diskIds)) {
      request.diskIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.diskIds, "DiskIds", "json");
    }

    if (!$dara.isNull(tmpReq.instanceIds)) {
      request.instanceIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.instanceIds, "InstanceIds", "json");
    }

    if (!$dara.isNull(tmpReq.regionIds)) {
      request.regionIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.regionIds, "RegionIds", "json");
    }

    let query = { };
    if (!$dara.isNull(request.deploymentType)) {
      query["DeploymentType"] = request.deploymentType;
    }

    if (!$dara.isNull(request.diskIdsShrink)) {
      query["DiskIds"] = request.diskIdsShrink;
    }

    if (!$dara.isNull(request.instanceIdsShrink)) {
      query["InstanceIds"] = request.instanceIdsShrink;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.regionIdsShrink)) {
      query["RegionIds"] = request.regionIdsShrink;
    }

    if (!$dara.isNull(request.SDGId)) {
      query["SDGId"] = request.SDGId;
    }

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSDGDeploymentStatus",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSDGDeploymentStatusResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSDGDeploymentStatusResponse({}));
  }

  /**
   * Queries the deployment status of an SDG.
   * 
   * @param request - DescribeSDGDeploymentStatusRequest
   * @returns DescribeSDGDeploymentStatusResponse
   */
  async describeSDGDeploymentStatus(request: $_model.DescribeSDGDeploymentStatusRequest): Promise<$_model.DescribeSDGDeploymentStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSDGDeploymentStatusWithOptions(request, runtime);
  }

  /**
   * Queries the information about shared disks in a specified SDG.
   * 
   * @param request - DescribeSDGSharedDisksRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSDGSharedDisksResponse
   */
  async describeSDGSharedDisksWithOptions(request: $_model.DescribeSDGSharedDisksRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSDGSharedDisksResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.namespace)) {
      query["Namespace"] = request.namespace;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.sdgId)) {
      query["SdgId"] = request.sdgId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSDGSharedDisks",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSDGSharedDisksResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSDGSharedDisksResponse({}));
  }

  /**
   * Queries the information about shared disks in a specified SDG.
   * 
   * @param request - DescribeSDGSharedDisksRequest
   * @returns DescribeSDGSharedDisksResponse
   */
  async describeSDGSharedDisks(request: $_model.DescribeSDGSharedDisksRequest): Promise<$_model.DescribeSDGSharedDisksResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSDGSharedDisksWithOptions(request, runtime);
  }

  /**
   * Queries the details of created shared data groups.
   * 
   * @param tmpReq - DescribeSDGsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSDGsResponse
   */
  async describeSDGsWithOptions(tmpReq: $_model.DescribeSDGsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSDGsResponse> {
    tmpReq.validate();
    let request = new $_model.DescribeSDGsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.instanceIds)) {
      request.instanceIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.instanceIds, "InstanceIds", "json");
    }

    if (!$dara.isNull(tmpReq.SDGIds)) {
      request.SDGIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.SDGIds, "SDGIds", "json");
    }

    let query = { };
    if (!$dara.isNull(request.instanceIdsShrink)) {
      query["InstanceIds"] = request.instanceIdsShrink;
    }

    if (!$dara.isNull(request.SDGIdsShrink)) {
      query["SDGIds"] = request.SDGIdsShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSDGs",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSDGsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSDGsResponse({}));
  }

  /**
   * Queries the details of created shared data groups.
   * 
   * @param request - DescribeSDGsRequest
   * @returns DescribeSDGsResponse
   */
  async describeSDGs(request: $_model.DescribeSDGsRequest): Promise<$_model.DescribeSDGsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSDGsWithOptions(request, runtime);
  }

  /**
   * Queries the secondary public IP addresses that have been created.
   * 
   * @param request - DescribeSecondaryPublicIpAddressesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSecondaryPublicIpAddressesResponse
   */
  async describeSecondaryPublicIpAddressesWithOptions(request: $_model.DescribeSecondaryPublicIpAddressesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSecondaryPublicIpAddressesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ensRegionId)) {
      query["EnsRegionId"] = request.ensRegionId;
    }

    if (!$dara.isNull(request.ensRegionIds)) {
      query["EnsRegionIds"] = request.ensRegionIds;
    }

    if (!$dara.isNull(request.isp)) {
      query["Isp"] = request.isp;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.secondaryPublicIpAddress)) {
      query["SecondaryPublicIpAddress"] = request.secondaryPublicIpAddress;
    }

    if (!$dara.isNull(request.secondaryPublicIpId)) {
      query["SecondaryPublicIpId"] = request.secondaryPublicIpId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSecondaryPublicIpAddresses",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSecondaryPublicIpAddressesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSecondaryPublicIpAddressesResponse({}));
  }

  /**
   * Queries the secondary public IP addresses that have been created.
   * 
   * @param request - DescribeSecondaryPublicIpAddressesRequest
   * @returns DescribeSecondaryPublicIpAddressesResponse
   */
  async describeSecondaryPublicIpAddresses(request: $_model.DescribeSecondaryPublicIpAddressesRequest): Promise<$_model.DescribeSecondaryPublicIpAddressesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSecondaryPublicIpAddressesWithOptions(request, runtime);
  }

  /**
   * You can invoke DescribeSecurityGroupAttribute to query the security group rules of a security group.
   * 
   * @param request - DescribeSecurityGroupAttributeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSecurityGroupAttributeResponse
   */
  async describeSecurityGroupAttributeWithOptions(request: $_model.DescribeSecurityGroupAttributeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSecurityGroupAttributeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.securityGroupId)) {
      query["SecurityGroupId"] = request.securityGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSecurityGroupAttribute",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSecurityGroupAttributeResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSecurityGroupAttributeResponse({}));
  }

  /**
   * You can invoke DescribeSecurityGroupAttribute to query the security group rules of a security group.
   * 
   * @param request - DescribeSecurityGroupAttributeRequest
   * @returns DescribeSecurityGroupAttributeResponse
   */
  async describeSecurityGroupAttribute(request: $_model.DescribeSecurityGroupAttributeRequest): Promise<$_model.DescribeSecurityGroupAttributeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSecurityGroupAttributeWithOptions(request, runtime);
  }

  /**
   * Queries details about created security groups.
   * 
   * @param request - DescribeSecurityGroupsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSecurityGroupsResponse
   */
  async describeSecurityGroupsWithOptions(request: $_model.DescribeSecurityGroupsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSecurityGroupsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.securityGroupId)) {
      query["SecurityGroupId"] = request.securityGroupId;
    }

    if (!$dara.isNull(request.securityGroupName)) {
      query["SecurityGroupName"] = request.securityGroupName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSecurityGroups",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSecurityGroupsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSecurityGroupsResponse({}));
  }

  /**
   * Queries details about created security groups.
   * 
   * @param request - DescribeSecurityGroupsRequest
   * @returns DescribeSecurityGroupsResponse
   */
  async describeSecurityGroups(request: $_model.DescribeSecurityGroupsRequest): Promise<$_model.DescribeSecurityGroupsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSecurityGroupsWithOptions(request, runtime);
  }

  /**
   * Queries custom images.
   * 
   * @param request - DescribeSelfImagesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSelfImagesResponse
   */
  async describeSelfImagesWithOptions(request: $_model.DescribeSelfImagesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSelfImagesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.imageId)) {
      query["ImageId"] = request.imageId;
    }

    if (!$dara.isNull(request.imageName)) {
      query["ImageName"] = request.imageName;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.snapshotId)) {
      query["SnapshotId"] = request.snapshotId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSelfImages",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSelfImagesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSelfImagesResponse({}));
  }

  /**
   * Queries custom images.
   * 
   * @param request - DescribeSelfImagesRequest
   * @returns DescribeSelfImagesResponse
   */
  async describeSelfImages(request: $_model.DescribeSelfImagesRequest): Promise<$_model.DescribeSelfImagesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSelfImagesWithOptions(request, runtime);
  }

  /**
   * Queries the real-time status of instance devices or containers that are being scheduled for the specified UUID.
   * 
   * @param request - DescribeServcieScheduleRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeServcieScheduleResponse
   */
  async describeServcieScheduleWithOptions(request: $_model.DescribeServcieScheduleRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeServcieScheduleResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appId)) {
      query["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.podConfigName)) {
      query["PodConfigName"] = request.podConfigName;
    }

    if (!$dara.isNull(request.uuid)) {
      query["Uuid"] = request.uuid;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeServcieSchedule",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeServcieScheduleResponse>(await this.callApi(params, req, runtime), new $_model.DescribeServcieScheduleResponse({}));
  }

  /**
   * Queries the real-time status of instance devices or containers that are being scheduled for the specified UUID.
   * 
   * @param request - DescribeServcieScheduleRequest
   * @returns DescribeServcieScheduleResponse
   */
  async describeServcieSchedule(request: $_model.DescribeServcieScheduleRequest): Promise<$_model.DescribeServcieScheduleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeServcieScheduleWithOptions(request, runtime);
  }

  /**
   * Queries listener-level monitoring data for an ESLB instance.
   * 
   * @remarks
   * - API call rate limit: 100 calls per second.
   * - Call rate limit per user: 10 calls per second.
   * 
   * @param request - DescribeServerLoadBalancerListenMonitorRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeServerLoadBalancerListenMonitorResponse
   */
  async describeServerLoadBalancerListenMonitorWithOptions(request: $_model.DescribeServerLoadBalancerListenMonitorRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeServerLoadBalancerListenMonitorResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeServerLoadBalancerListenMonitor",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeServerLoadBalancerListenMonitorResponse>(await this.callApi(params, req, runtime), new $_model.DescribeServerLoadBalancerListenMonitorResponse({}));
  }

  /**
   * Queries listener-level monitoring data for an ESLB instance.
   * 
   * @remarks
   * - API call rate limit: 100 calls per second.
   * - Call rate limit per user: 10 calls per second.
   * 
   * @param request - DescribeServerLoadBalancerListenMonitorRequest
   * @returns DescribeServerLoadBalancerListenMonitorResponse
   */
  async describeServerLoadBalancerListenMonitor(request: $_model.DescribeServerLoadBalancerListenMonitorRequest): Promise<$_model.DescribeServerLoadBalancerListenMonitorResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeServerLoadBalancerListenMonitorWithOptions(request, runtime);
  }

  /**
   * Queries the request monitoring data of an ESLB instance.
   * 
   * @remarks
   * - API call rate: 100 calls per second.
   * - Call rate per user: 10 calls per second.
   * 
   * @param request - DescribeServerLoadBalancerMonitorRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeServerLoadBalancerMonitorResponse
   */
  async describeServerLoadBalancerMonitorWithOptions(request: $_model.DescribeServerLoadBalancerMonitorRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeServerLoadBalancerMonitorResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeServerLoadBalancerMonitor",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeServerLoadBalancerMonitorResponse>(await this.callApi(params, req, runtime), new $_model.DescribeServerLoadBalancerMonitorResponse({}));
  }

  /**
   * Queries the request monitoring data of an ESLB instance.
   * 
   * @remarks
   * - API call rate: 100 calls per second.
   * - Call rate per user: 10 calls per second.
   * 
   * @param request - DescribeServerLoadBalancerMonitorRequest
   * @returns DescribeServerLoadBalancerMonitorResponse
   */
  async describeServerLoadBalancerMonitor(request: $_model.DescribeServerLoadBalancerMonitorRequest): Promise<$_model.DescribeServerLoadBalancerMonitorResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeServerLoadBalancerMonitorWithOptions(request, runtime);
  }

  /**
   * Queries the billing records of shared disks that use SDG.
   * 
   * @param tmpReq - DescribeSharedDiskRecordsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSharedDiskRecordsResponse
   */
  async describeSharedDiskRecordsWithOptions(tmpReq: $_model.DescribeSharedDiskRecordsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSharedDiskRecordsResponse> {
    tmpReq.validate();
    let request = new $_model.DescribeSharedDiskRecordsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.diskIds)) {
      request.diskIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.diskIds, "DiskIds", "json");
    }

    if (!$dara.isNull(tmpReq.namespaces)) {
      request.namespacesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.namespaces, "Namespaces", "json");
    }

    if (!$dara.isNull(tmpReq.regionIds)) {
      request.regionIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.regionIds, "RegionIds", "json");
    }

    if (!$dara.isNull(tmpReq.sdgIds)) {
      request.sdgIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.sdgIds, "SdgIds", "json");
    }

    let query = { };
    if (!$dara.isNull(request.diskIdsShrink)) {
      query["DiskIds"] = request.diskIdsShrink;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.namespacesShrink)) {
      query["Namespaces"] = request.namespacesShrink;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.regionIdsShrink)) {
      query["RegionIds"] = request.regionIdsShrink;
    }

    if (!$dara.isNull(request.sdgIdsShrink)) {
      query["SdgIds"] = request.sdgIdsShrink;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSharedDiskRecords",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSharedDiskRecordsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSharedDiskRecordsResponse({}));
  }

  /**
   * Queries the billing records of shared disks that use SDG.
   * 
   * @param request - DescribeSharedDiskRecordsRequest
   * @returns DescribeSharedDiskRecordsResponse
   */
  async describeSharedDiskRecords(request: $_model.DescribeSharedDiskRecordsRequest): Promise<$_model.DescribeSharedDiskRecordsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSharedDiskRecordsWithOptions(request, runtime);
  }

  /**
   * Queries snapshot information.
   * 
   * @param request - DescribeSnapshotsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSnapshotsResponse
   */
  async describeSnapshotsWithOptions(request: $_model.DescribeSnapshotsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSnapshotsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.diskId)) {
      query["DiskId"] = request.diskId;
    }

    if (!$dara.isNull(request.ensRegionId)) {
      query["EnsRegionId"] = request.ensRegionId;
    }

    if (!$dara.isNull(request.ensRegionIds)) {
      query["EnsRegionIds"] = request.ensRegionIds;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.snapshotId)) {
      query["SnapshotId"] = request.snapshotId;
    }

    if (!$dara.isNull(request.snapshotName)) {
      query["SnapshotName"] = request.snapshotName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSnapshots",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSnapshotsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSnapshotsResponse({}));
  }

  /**
   * Queries snapshot information.
   * 
   * @param request - DescribeSnapshotsRequest
   * @returns DescribeSnapshotsResponse
   */
  async describeSnapshots(request: $_model.DescribeSnapshotsRequest): Promise<$_model.DescribeSnapshotsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSnapshotsWithOptions(request, runtime);
  }

  /**
   * Queries a specific source network address translation (SNAT) entry.
   * 
   * @param request - DescribeSnatAttributeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSnatAttributeResponse
   */
  async describeSnatAttributeWithOptions(request: $_model.DescribeSnatAttributeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSnatAttributeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.snatEntryId)) {
      query["SnatEntryId"] = request.snatEntryId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSnatAttribute",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSnatAttributeResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSnatAttributeResponse({}));
  }

  /**
   * Queries a specific source network address translation (SNAT) entry.
   * 
   * @param request - DescribeSnatAttributeRequest
   * @returns DescribeSnatAttributeResponse
   */
  async describeSnatAttribute(request: $_model.DescribeSnatAttributeRequest): Promise<$_model.DescribeSnatAttributeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSnatAttributeWithOptions(request, runtime);
  }

  /**
   * Queries source network address translation (SNAT) entries.
   * 
   * @param request - DescribeSnatTableEntriesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSnatTableEntriesResponse
   */
  async describeSnatTableEntriesWithOptions(request: $_model.DescribeSnatTableEntriesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSnatTableEntriesResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSnatTableEntries",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSnatTableEntriesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSnatTableEntriesResponse({}));
  }

  /**
   * Queries source network address translation (SNAT) entries.
   * 
   * @param request - DescribeSnatTableEntriesRequest
   * @returns DescribeSnatTableEntriesResponse
   */
  async describeSnatTableEntries(request: $_model.DescribeSnatTableEntriesRequest): Promise<$_model.DescribeSnatTableEntriesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSnatTableEntriesWithOptions(request, runtime);
  }

  /**
   * Queries storage gateways.
   * 
   * @param request - DescribeStorageGatewayRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeStorageGatewayResponse
   */
  async describeStorageGatewayWithOptions(request: $_model.DescribeStorageGatewayRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeStorageGatewayResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ensRegionId)) {
      query["EnsRegionId"] = request.ensRegionId;
    }

    if (!$dara.isNull(request.gatewayId)) {
      query["GatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.gatewayType)) {
      query["GatewayType"] = request.gatewayType;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.vpcId)) {
      query["VpcId"] = request.vpcId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeStorageGateway",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeStorageGatewayResponse>(await this.callApi(params, req, runtime), new $_model.DescribeStorageGatewayResponse({}));
  }

  /**
   * Queries storage gateways.
   * 
   * @param request - DescribeStorageGatewayRequest
   * @returns DescribeStorageGatewayResponse
   */
  async describeStorageGateway(request: $_model.DescribeStorageGatewayRequest): Promise<$_model.DescribeStorageGatewayResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeStorageGatewayWithOptions(request, runtime);
  }

  /**
   * Queries volumes.
   * 
   * @param request - DescribeStorageVolumeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeStorageVolumeResponse
   */
  async describeStorageVolumeWithOptions(request: $_model.DescribeStorageVolumeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeStorageVolumeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ensRegionId)) {
      query["EnsRegionId"] = request.ensRegionId;
    }

    if (!$dara.isNull(request.gatewayId)) {
      query["GatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.isEnable)) {
      query["IsEnable"] = request.isEnable;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.storageId)) {
      query["StorageId"] = request.storageId;
    }

    if (!$dara.isNull(request.volumeId)) {
      query["VolumeId"] = request.volumeId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeStorageVolume",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeStorageVolumeResponse>(await this.callApi(params, req, runtime), new $_model.DescribeStorageVolumeResponse({}));
  }

  /**
   * Queries volumes.
   * 
   * @param request - DescribeStorageVolumeRequest
   * @returns DescribeStorageVolumeResponse
   */
  async describeStorageVolume(request: $_model.DescribeStorageVolumeRequest): Promise<$_model.DescribeStorageVolumeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeStorageVolumeWithOptions(request, runtime);
  }

  /**
   * Queries the bandwidth that you use within a specified period of time.
   * 
   * @param request - DescribeUserBandWidthDataRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeUserBandWidthDataResponse
   */
  async describeUserBandWidthDataWithOptions(request: $_model.DescribeUserBandWidthDataRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeUserBandWidthDataResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.ensRegionId)) {
      query["EnsRegionId"] = request.ensRegionId;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.isp)) {
      query["Isp"] = request.isp;
    }

    if (!$dara.isNull(request.period)) {
      query["Period"] = request.period;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeUserBandWidthData",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeUserBandWidthDataResponse>(await this.callApi(params, req, runtime), new $_model.DescribeUserBandWidthDataResponse({}));
  }

  /**
   * Queries the bandwidth that you use within a specified period of time.
   * 
   * @param request - DescribeUserBandWidthDataRequest
   * @returns DescribeUserBandWidthDataResponse
   */
  async describeUserBandWidthData(request: $_model.DescribeUserBandWidthDataRequest): Promise<$_model.DescribeUserBandWidthDataResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeUserBandWidthDataWithOptions(request, runtime);
  }

  /**
   * Queries the configuration information of a specified vSwitch.
   * 
   * @param request - DescribeVSwitchAttributesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeVSwitchAttributesResponse
   */
  async describeVSwitchAttributesWithOptions(request: $_model.DescribeVSwitchAttributesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeVSwitchAttributesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.vSwitchId)) {
      query["VSwitchId"] = request.vSwitchId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeVSwitchAttributes",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeVSwitchAttributesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeVSwitchAttributesResponse({}));
  }

  /**
   * Queries the configuration information of a specified vSwitch.
   * 
   * @param request - DescribeVSwitchAttributesRequest
   * @returns DescribeVSwitchAttributesResponse
   */
  async describeVSwitchAttributes(request: $_model.DescribeVSwitchAttributesRequest): Promise<$_model.DescribeVSwitchAttributesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeVSwitchAttributesWithOptions(request, runtime);
  }

  /**
   * Queries information about vSwitches available for networking. Internal networks are organized by vSwitch.
   * 
   * @param request - DescribeVSwitchesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeVSwitchesResponse
   */
  async describeVSwitchesWithOptions(request: $_model.DescribeVSwitchesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeVSwitchesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.enableIpv6)) {
      query["EnableIpv6"] = request.enableIpv6;
    }

    if (!$dara.isNull(request.ensRegionId)) {
      query["EnsRegionId"] = request.ensRegionId;
    }

    if (!$dara.isNull(request.ensRegionIds)) {
      query["EnsRegionIds"] = request.ensRegionIds;
    }

    if (!$dara.isNull(request.networkId)) {
      query["NetworkId"] = request.networkId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.vSwitchId)) {
      query["VSwitchId"] = request.vSwitchId;
    }

    if (!$dara.isNull(request.vSwitchIds)) {
      query["VSwitchIds"] = request.vSwitchIds;
    }

    if (!$dara.isNull(request.vSwitchName)) {
      query["VSwitchName"] = request.vSwitchName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeVSwitches",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeVSwitchesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeVSwitchesResponse({}));
  }

  /**
   * Queries information about vSwitches available for networking. Internal networks are organized by vSwitch.
   * 
   * @param request - DescribeVSwitchesRequest
   * @returns DescribeVSwitchesResponse
   */
  async describeVSwitches(request: $_model.DescribeVSwitchesRequest): Promise<$_model.DescribeVSwitchesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeVSwitchesWithOptions(request, runtime);
  }

  /**
   * Detaches a pay-as-you-go data cloud disk from an ENS instance. Only separately purchased pay-as-you-go disks can be detached. Disks created along with the instance are not supported.
   * 
   * @param request - DetachDiskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DetachDiskResponse
   */
  async detachDiskWithOptions(request: $_model.DetachDiskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DetachDiskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.diskId)) {
      query["DiskId"] = request.diskId;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DetachDisk",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DetachDiskResponse>(await this.callApi(params, req, runtime), new $_model.DetachDiskResponse({}));
  }

  /**
   * Detaches a pay-as-you-go data cloud disk from an ENS instance. Only separately purchased pay-as-you-go disks can be detached. Disks created along with the instance are not supported.
   * 
   * @param request - DetachDiskRequest
   * @returns DetachDiskResponse
   */
  async detachDisk(request: $_model.DetachDiskRequest): Promise<$_model.DetachDiskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.detachDiskWithOptions(request, runtime);
  }

  /**
   * Unmounts the SDG.
   * 
   * @param tmpReq - DetachInstanceSDGRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DetachInstanceSDGResponse
   */
  async detachInstanceSDGWithOptions(tmpReq: $_model.DetachInstanceSDGRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DetachInstanceSDGResponse> {
    tmpReq.validate();
    let request = new $_model.DetachInstanceSDGShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.instanceIds)) {
      request.instanceIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.instanceIds, "InstanceIds", "json");
    }

    let query = { };
    if (!$dara.isNull(request.instanceIdsShrink)) {
      query["InstanceIds"] = request.instanceIdsShrink;
    }

    if (!$dara.isNull(request.SDGId)) {
      query["SDGId"] = request.SDGId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DetachInstanceSDG",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DetachInstanceSDGResponse>(await this.callApi(params, req, runtime), new $_model.DetachInstanceSDGResponse({}));
  }

  /**
   * Unmounts the SDG.
   * 
   * @param request - DetachInstanceSDGRequest
   * @returns DetachInstanceSDGResponse
   */
  async detachInstanceSDG(request: $_model.DetachInstanceSDGRequest): Promise<$_model.DetachInstanceSDGResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.detachInstanceSDGWithOptions(request, runtime);
  }

  /**
   * Detaches a specified key pair from up to 30 instances in a batch. You can specify the key pair by name or ID.
   * 
   * @remarks
   * ## Request description
   * This batch API operation detaches a key pair from instances. You can only perform this operation on stopped instances.
   * - You can detach the key pair from up to 30 instances in a single request.
   * - If the key pair name of an instance does not match the specified KeyPairName, an error is returned.
   * - You must specify at least one of KeyPairName and KeyPairId.
   * - Pass KeyPairId when you call this operation. KeyPairName will be deprecated.
   * 
   * @param tmpReq - DetachKeyPairRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DetachKeyPairResponse
   */
  async detachKeyPairWithOptions(tmpReq: $_model.DetachKeyPairRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DetachKeyPairResponse> {
    tmpReq.validate();
    let request = new $_model.DetachKeyPairShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.instanceIds)) {
      request.instanceIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.instanceIds, "InstanceIds", "json");
    }

    let query = { };
    if (!$dara.isNull(request.instanceIdsShrink)) {
      query["InstanceIds"] = request.instanceIdsShrink;
    }

    if (!$dara.isNull(request.keyPairId)) {
      query["KeyPairId"] = request.keyPairId;
    }

    if (!$dara.isNull(request.keyPairName)) {
      query["KeyPairName"] = request.keyPairName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DetachKeyPair",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DetachKeyPairResponse>(await this.callApi(params, req, runtime), new $_model.DetachKeyPairResponse({}));
  }

  /**
   * Detaches a specified key pair from up to 30 instances in a batch. You can specify the key pair by name or ID.
   * 
   * @remarks
   * ## Request description
   * This batch API operation detaches a key pair from instances. You can only perform this operation on stopped instances.
   * - You can detach the key pair from up to 30 instances in a single request.
   * - If the key pair name of an instance does not match the specified KeyPairName, an error is returned.
   * - You must specify at least one of KeyPairName and KeyPairId.
   * - Pass KeyPairId when you call this operation. KeyPairName will be deprecated.
   * 
   * @param request - DetachKeyPairRequest
   * @returns DetachKeyPairResponse
   */
  async detachKeyPair(request: $_model.DetachKeyPairRequest): Promise<$_model.DetachKeyPairResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.detachKeyPairWithOptions(request, runtime);
  }

  /**
   * Invokes DetachNetworkInterface to uninstall one of the elastic network interfaces (ENIs), which serves as a network interface controller (NIC), from an instance.
   * 
   * @remarks
   * When you invoke this operation, take note of the following items:
   * - You cannot uninstall the primary network interface controller (NIC) from an instance.
   * - The elastic network interfaces (ENIs) must be in the InUse state.
   * - The instance must be in the Stopped state.
   * - This operation is asynchronous. After you invoke it successfully, you can query the status of the elastic network interfaces (ENIs) to check the operation result.
   * 
   * @param request - DetachNetworkInterfaceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DetachNetworkInterfaceResponse
   */
  async detachNetworkInterfaceWithOptions(request: $_model.DetachNetworkInterfaceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DetachNetworkInterfaceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.networkInterfaceId)) {
      query["NetworkInterfaceId"] = request.networkInterfaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DetachNetworkInterface",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DetachNetworkInterfaceResponse>(await this.callApi(params, req, runtime), new $_model.DetachNetworkInterfaceResponse({}));
  }

  /**
   * Invokes DetachNetworkInterface to uninstall one of the elastic network interfaces (ENIs), which serves as a network interface controller (NIC), from an instance.
   * 
   * @remarks
   * When you invoke this operation, take note of the following items:
   * - You cannot uninstall the primary network interface controller (NIC) from an instance.
   * - The elastic network interfaces (ENIs) must be in the InUse state.
   * - The instance must be in the Stopped state.
   * - This operation is asynchronous. After you invoke it successfully, you can query the status of the elastic network interfaces (ENIs) to check the operation result.
   * 
   * @param request - DetachNetworkInterfaceRequest
   * @returns DetachNetworkInterfaceResponse
   */
  async detachNetworkInterface(request: $_model.DetachNetworkInterfaceRequest): Promise<$_model.DetachNetworkInterfaceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.detachNetworkInterfaceWithOptions(request, runtime);
  }

  /**
   * Distributes pre-pushed data to the edge resource instances of an application. The target edge resources support multiple canary release strategies, file extraction, and container restarts.
   * 
   * @param request - DistApplicationDataRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DistApplicationDataResponse
   */
  async distApplicationDataWithOptions(request: $_model.DistApplicationDataRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DistApplicationDataResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appId)) {
      query["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.data)) {
      query["Data"] = request.data;
    }

    if (!$dara.isNull(request.distStrategy)) {
      query["DistStrategy"] = request.distStrategy;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DistApplicationData",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DistApplicationDataResponse>(await this.callApi(params, req, runtime), new $_model.DistApplicationDataResponse({}));
  }

  /**
   * Distributes pre-pushed data to the edge resource instances of an application. The target edge resources support multiple canary release strategies, file extraction, and container restarts.
   * 
   * @param request - DistApplicationDataRequest
   * @returns DistApplicationDataResponse
   */
  async distApplicationData(request: $_model.DistApplicationDataRequest): Promise<$_model.DistApplicationDataResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.distApplicationDataWithOptions(request, runtime);
  }

  /**
   * Migrates an instance across nodes after an O&M event occurs on the instance.
   * 
   * @remarks
   * - This O&M operation currently supports only the following event type: Instance:SystemUpgrade.Migrate (migration required due to underlying upgrades).
   * 
   * @param request - EventMigrateInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns EventMigrateInstanceResponse
   */
  async eventMigrateInstanceWithOptions(request: $_model.EventMigrateInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.EventMigrateInstanceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.dataPolicy)) {
      query["DataPolicy"] = request.dataPolicy;
    }

    if (!$dara.isNull(request.eventId)) {
      query["EventId"] = request.eventId;
    }

    if (!$dara.isNull(request.opsType)) {
      query["OpsType"] = request.opsType;
    }

    if (!$dara.isNull(request.password)) {
      query["Password"] = request.password;
    }

    if (!$dara.isNull(request.planTime)) {
      query["PlanTime"] = request.planTime;
    }

    if (!$dara.isNull(request.planUtcTime)) {
      query["PlanUtcTime"] = request.planUtcTime;
    }

    if (!$dara.isNull(request.resourceId)) {
      query["ResourceId"] = request.resourceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "EventMigrateInstance",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.EventMigrateInstanceResponse>(await this.callApi(params, req, runtime), new $_model.EventMigrateInstanceResponse({}));
  }

  /**
   * Migrates an instance across nodes after an O&M event occurs on the instance.
   * 
   * @remarks
   * - This O&M operation currently supports only the following event type: Instance:SystemUpgrade.Migrate (migration required due to underlying upgrades).
   * 
   * @param request - EventMigrateInstanceRequest
   * @returns EventMigrateInstanceResponse
   */
  async eventMigrateInstance(request: $_model.EventMigrateInstanceRequest): Promise<$_model.EventMigrateInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.eventMigrateInstanceWithOptions(request, runtime);
  }

  /**
   * Restarts an instance after an O&M event occurs.
   * 
   * @remarks
   * - This O&M operation currently supports only the following event type: Instance:SystemMaintenance.Reboot (instance restart due to system maintenance).
   * 
   * @param request - EventRebootInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns EventRebootInstanceResponse
   */
  async eventRebootInstanceWithOptions(request: $_model.EventRebootInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.EventRebootInstanceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.eventId)) {
      query["EventId"] = request.eventId;
    }

    if (!$dara.isNull(request.opsType)) {
      query["OpsType"] = request.opsType;
    }

    if (!$dara.isNull(request.planTime)) {
      query["PlanTime"] = request.planTime;
    }

    if (!$dara.isNull(request.planUtcTime)) {
      query["PlanUtcTime"] = request.planUtcTime;
    }

    if (!$dara.isNull(request.resourceId)) {
      query["ResourceId"] = request.resourceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "EventRebootInstance",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.EventRebootInstanceResponse>(await this.callApi(params, req, runtime), new $_model.EventRebootInstanceResponse({}));
  }

  /**
   * Restarts an instance after an O&M event occurs.
   * 
   * @remarks
   * - This O&M operation currently supports only the following event type: Instance:SystemMaintenance.Reboot (instance restart due to system maintenance).
   * 
   * @param request - EventRebootInstanceRequest
   * @returns EventRebootInstanceResponse
   */
  async eventRebootInstance(request: $_model.EventRebootInstanceRequest): Promise<$_model.EventRebootInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.eventRebootInstanceWithOptions(request, runtime);
  }

  /**
   * Redeploys a specified resource immediately or at a scheduled time.
   * 
   * @remarks
   * - This O&M operation currently supports only the following event types: Instance:SystemFailure.Redeploy (instance redeployment due to system failures) and Instance:SystemMaintenance.Redeploy (instance redeployment due to system maintenance).
   * 
   * @param request - EventRedeployInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns EventRedeployInstanceResponse
   */
  async eventRedeployInstanceWithOptions(request: $_model.EventRedeployInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.EventRedeployInstanceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.eventId)) {
      query["EventId"] = request.eventId;
    }

    if (!$dara.isNull(request.opsType)) {
      query["OpsType"] = request.opsType;
    }

    if (!$dara.isNull(request.planTime)) {
      query["PlanTime"] = request.planTime;
    }

    if (!$dara.isNull(request.planUtcTime)) {
      query["PlanUtcTime"] = request.planUtcTime;
    }

    if (!$dara.isNull(request.resourceId)) {
      query["ResourceId"] = request.resourceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "EventRedeployInstance",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.EventRedeployInstanceResponse>(await this.callApi(params, req, runtime), new $_model.EventRedeployInstanceResponse({}));
  }

  /**
   * Redeploys a specified resource immediately or at a scheduled time.
   * 
   * @remarks
   * - This O&M operation currently supports only the following event types: Instance:SystemFailure.Redeploy (instance redeployment due to system failures) and Instance:SystemMaintenance.Redeploy (instance redeployment due to system maintenance).
   * 
   * @param request - EventRedeployInstanceRequest
   * @returns EventRedeployInstanceResponse
   */
  async eventRedeployInstance(request: $_model.EventRedeployInstanceRequest): Promise<$_model.EventRedeployInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.eventRedeployInstanceWithOptions(request, runtime);
  }

  /**
   * Exports billing details within a specific time range.
   * 
   * @param request - ExportBillDetailDataRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ExportBillDetailDataResponse
   */
  async exportBillDetailDataWithOptions(request: $_model.ExportBillDetailDataRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ExportBillDetailDataResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.endDate)) {
      query["EndDate"] = request.endDate;
    }

    if (!$dara.isNull(request.startDate)) {
      query["StartDate"] = request.startDate;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ExportBillDetailData",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ExportBillDetailDataResponse>(await this.callApi(params, req, runtime), new $_model.ExportBillDetailDataResponse({}));
  }

  /**
   * Exports billing details within a specific time range.
   * 
   * @param request - ExportBillDetailDataRequest
   * @returns ExportBillDetailDataResponse
   */
  async exportBillDetailData(request: $_model.ExportBillDetailDataRequest): Promise<$_model.ExportBillDetailDataResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.exportBillDetailDataWithOptions(request, runtime);
  }

  /**
   * Exports a custom image to an Object Storage Service (OSS) bucket in the same region as the image.
   * 
   * @param request - ExportImageRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ExportImageResponse
   */
  async exportImageWithOptions(request: $_model.ExportImageRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ExportImageResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.imageId)) {
      query["ImageId"] = request.imageId;
    }

    if (!$dara.isNull(request.OSSBucket)) {
      query["OSSBucket"] = request.OSSBucket;
    }

    if (!$dara.isNull(request.OSSPrefix)) {
      query["OSSPrefix"] = request.OSSPrefix;
    }

    if (!$dara.isNull(request.OSSRegionId)) {
      query["OSSRegionId"] = request.OSSRegionId;
    }

    if (!$dara.isNull(request.roleName)) {
      query["RoleName"] = request.roleName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ExportImage",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ExportImageResponse>(await this.callApi(params, req, runtime), new $_model.ExportImageResponse({}));
  }

  /**
   * Exports a custom image to an Object Storage Service (OSS) bucket in the same region as the image.
   * 
   * @param request - ExportImageRequest
   * @returns ExportImageResponse
   */
  async exportImage(request: $_model.ExportImageRequest): Promise<$_model.ExportImageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.exportImageWithOptions(request, runtime);
  }

  /**
   * Exports the metering data within a specific time range.
   * 
   * @param request - ExportMeasurementDataRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ExportMeasurementDataResponse
   */
  async exportMeasurementDataWithOptions(request: $_model.ExportMeasurementDataRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ExportMeasurementDataResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.endDate)) {
      query["EndDate"] = request.endDate;
    }

    if (!$dara.isNull(request.startDate)) {
      query["StartDate"] = request.startDate;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ExportMeasurementData",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ExportMeasurementDataResponse>(await this.callApi(params, req, runtime), new $_model.ExportMeasurementDataResponse({}));
  }

  /**
   * Exports the metering data within a specific time range.
   * 
   * @param request - ExportMeasurementDataRequest
   * @returns ExportMeasurementDataResponse
   */
  async exportMeasurementData(request: $_model.ExportMeasurementDataRequest): Promise<$_model.ExportMeasurementDataResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.exportMeasurementDataWithOptions(request, runtime);
  }

  /**
   * Queries the access control list (ACL) of a bucket.
   * 
   * @param request - GetBucketAclRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetBucketAclResponse
   */
  async getBucketAclWithOptions(request: $_model.GetBucketAclRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetBucketAclResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.bucketName)) {
      query["BucketName"] = request.bucketName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetBucketAcl",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetBucketAclResponse>(await this.callApi(params, req, runtime), new $_model.GetBucketAclResponse({}));
  }

  /**
   * Queries the access control list (ACL) of a bucket.
   * 
   * @param request - GetBucketAclRequest
   * @returns GetBucketAclResponse
   */
  async getBucketAcl(request: $_model.GetBucketAclRequest): Promise<$_model.GetBucketAclResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getBucketAclWithOptions(request, runtime);
  }

  /**
   * You can call GetBucketInfo to retrieve detailed Bucket information.
   * 
   * @param request - GetBucketInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetBucketInfoResponse
   */
  async getBucketInfoWithOptions(request: $_model.GetBucketInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetBucketInfoResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.bucketName)) {
      query["BucketName"] = request.bucketName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetBucketInfo",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetBucketInfoResponse>(await this.callApi(params, req, runtime), new $_model.GetBucketInfoResponse({}));
  }

  /**
   * You can call GetBucketInfo to retrieve detailed Bucket information.
   * 
   * @param request - GetBucketInfoRequest
   * @returns GetBucketInfoResponse
   */
  async getBucketInfo(request: $_model.GetBucketInfoRequest): Promise<$_model.GetBucketInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getBucketInfoWithOptions(request, runtime);
  }

  /**
   * Retrieves lifecycle rule information.
   * 
   * @param request - GetBucketLifecycleRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetBucketLifecycleResponse
   */
  async getBucketLifecycleWithOptions(request: $_model.GetBucketLifecycleRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetBucketLifecycleResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.bucketName)) {
      query["BucketName"] = request.bucketName;
    }

    if (!$dara.isNull(request.ruleId)) {
      query["RuleId"] = request.ruleId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetBucketLifecycle",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetBucketLifecycleResponse>(await this.callApi(params, req, runtime), new $_model.GetBucketLifecycleResponse({}));
  }

  /**
   * Retrieves lifecycle rule information.
   * 
   * @param request - GetBucketLifecycleRequest
   * @returns GetBucketLifecycleResponse
   */
  async getBucketLifecycle(request: $_model.GetBucketLifecycleRequest): Promise<$_model.GetBucketLifecycleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getBucketLifecycleWithOptions(request, runtime);
  }

  /**
   * Queries the details of a specified add-on in a cluster, including the version, parameter settings, and status of the add-on instance.
   * 
   * @remarks
   * It can be deleted only when the instance group information is empty.
   * 
   * @param request - GetClusterAddonInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetClusterAddonInstanceResponse
   */
  async getClusterAddonInstanceWithOptions(request: $_model.GetClusterAddonInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetClusterAddonInstanceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clusterId)) {
      query["ClusterId"] = request.clusterId;
    }

    if (!$dara.isNull(request.instanceName)) {
      query["InstanceName"] = request.instanceName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetClusterAddonInstance",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetClusterAddonInstanceResponse>(await this.callApi(params, req, runtime), new $_model.GetClusterAddonInstanceResponse({}));
  }

  /**
   * Queries the details of a specified add-on in a cluster, including the version, parameter settings, and status of the add-on instance.
   * 
   * @remarks
   * It can be deleted only when the instance group information is empty.
   * 
   * @param request - GetClusterAddonInstanceRequest
   * @returns GetClusterAddonInstanceResponse
   */
  async getClusterAddonInstance(request: $_model.GetClusterAddonInstanceRequest): Promise<$_model.GetClusterAddonInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getClusterAddonInstanceWithOptions(request, runtime);
  }

  /**
   * Queries the storage usage in the previous billing cycle and the cumulative number of calls for the current month.
   * 
   * @param request - GetOssStorageAndAccByBucketsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetOssStorageAndAccByBucketsResponse
   */
  async getOssStorageAndAccByBucketsWithOptions(request: $_model.GetOssStorageAndAccByBucketsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetOssStorageAndAccByBucketsResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetOssStorageAndAccByBuckets",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetOssStorageAndAccByBucketsResponse>(await this.callApi(params, req, runtime), new $_model.GetOssStorageAndAccByBucketsResponse({}));
  }

  /**
   * Queries the storage usage in the previous billing cycle and the cumulative number of calls for the current month.
   * 
   * @param request - GetOssStorageAndAccByBucketsRequest
   * @returns GetOssStorageAndAccByBucketsResponse
   */
  async getOssStorageAndAccByBuckets(request: $_model.GetOssStorageAndAccByBucketsRequest): Promise<$_model.GetOssStorageAndAccByBucketsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getOssStorageAndAccByBucketsWithOptions(request, runtime);
  }

  /**
   * Queries the calculated storage and bandwidth usage for a specified time period.
   * 
   * @remarks
   * The aggregation granularity for bandwidth and storage usage queries cannot exceed one day. Aggregate data is processed by taking the maximum value of the data points within a specified time period.
   * 
   * @param request - GetOssUsageDataRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetOssUsageDataResponse
   */
  async getOssUsageDataWithOptions(request: $_model.GetOssUsageDataRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetOssUsageDataResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetOssUsageData",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetOssUsageDataResponse>(await this.callApi(params, req, runtime), new $_model.GetOssUsageDataResponse({}));
  }

  /**
   * Queries the calculated storage and bandwidth usage for a specified time period.
   * 
   * @remarks
   * The aggregation granularity for bandwidth and storage usage queries cannot exceed one day. Aggregate data is processed by taking the maximum value of the data points within a specified time period.
   * 
   * @param request - GetOssUsageDataRequest
   * @returns GetOssUsageDataResponse
   */
  async getOssUsageData(request: $_model.GetOssUsageDataRequest): Promise<$_model.GetOssUsageDataResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getOssUsageDataWithOptions(request, runtime);
  }

  /**
   * Imports image information.
   * 
   * @remarks
   * ## Before you begin
   * Before you call this operation, you must grant ENS the permissions to read OSS image files. Create a RAM role whose trusted entity is ens.aliyuncs.com, and attach the AliyunOSSReadOnlyAccess system policy or another OSS read-only policy to the role. Then, store the OSS image files in a bucket that the role can read.
   * For the specific role name and authorization page, refer to the instructions for importing an image in the ENS console. If the authorization is not completed, the operation fails because the OSS files cannot be read.
   * 
   * @param tmpReq - ImportImageRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ImportImageResponse
   */
  async importImageWithOptions(tmpReq: $_model.ImportImageRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ImportImageResponse> {
    tmpReq.validate();
    let request = new $_model.ImportImageShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.diskDeviceMapping)) {
      request.diskDeviceMappingShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.diskDeviceMapping, "DiskDeviceMapping", "json");
    }

    let query = { };
    if (!$dara.isNull(request.architecture)) {
      query["Architecture"] = request.architecture;
    }

    if (!$dara.isNull(request.computeType)) {
      query["ComputeType"] = request.computeType;
    }

    if (!$dara.isNull(request.diskDeviceMappingShrink)) {
      query["DiskDeviceMapping"] = request.diskDeviceMappingShrink;
    }

    if (!$dara.isNull(request.imageFormat)) {
      query["ImageFormat"] = request.imageFormat;
    }

    if (!$dara.isNull(request.imageName)) {
      query["ImageName"] = request.imageName;
    }

    if (!$dara.isNull(request.licenseType)) {
      query["LicenseType"] = request.licenseType;
    }

    if (!$dara.isNull(request.OSSBucket)) {
      query["OSSBucket"] = request.OSSBucket;
    }

    if (!$dara.isNull(request.OSSObject)) {
      query["OSSObject"] = request.OSSObject;
    }

    if (!$dara.isNull(request.OSSRegion)) {
      query["OSSRegion"] = request.OSSRegion;
    }

    if (!$dara.isNull(request.OSType)) {
      query["OSType"] = request.OSType;
    }

    if (!$dara.isNull(request.OSVersion)) {
      query["OSVersion"] = request.OSVersion;
    }

    if (!$dara.isNull(request.platform)) {
      query["Platform"] = request.platform;
    }

    if (!$dara.isNull(request.targetOSSRegionId)) {
      query["TargetOSSRegionId"] = request.targetOSSRegionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ImportImage",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ImportImageResponse>(await this.callApi(params, req, runtime), new $_model.ImportImageResponse({}));
  }

  /**
   * Imports image information.
   * 
   * @remarks
   * ## Before you begin
   * Before you call this operation, you must grant ENS the permissions to read OSS image files. Create a RAM role whose trusted entity is ens.aliyuncs.com, and attach the AliyunOSSReadOnlyAccess system policy or another OSS read-only policy to the role. Then, store the OSS image files in a bucket that the role can read.
   * For the specific role name and authorization page, refer to the instructions for importing an image in the ENS console. If the authorization is not completed, the operation fails because the OSS files cannot be read.
   * 
   * @param request - ImportImageRequest
   * @returns ImportImageResponse
   */
  async importImage(request: $_model.ImportImageRequest): Promise<$_model.ImportImageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.importImageWithOptions(request, runtime);
  }

  /**
   * Imports the public key of an RSA key pair generated by other tools.
   * 
   * @remarks
   * - After the key pair is imported, Alibaba Cloud ENS stores the public key. You must securely store the private key of the key pair.
   * - Only the ssh-rsa format is supported.
   * 
   * @param request - ImportKeyPairRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ImportKeyPairResponse
   */
  async importKeyPairWithOptions(request: $_model.ImportKeyPairRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ImportKeyPairResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.keyPairName)) {
      query["KeyPairName"] = request.keyPairName;
    }

    if (!$dara.isNull(request.publicKeyBody)) {
      query["PublicKeyBody"] = request.publicKeyBody;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ImportKeyPair",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ImportKeyPairResponse>(await this.callApi(params, req, runtime), new $_model.ImportKeyPairResponse({}));
  }

  /**
   * Imports the public key of an RSA key pair generated by other tools.
   * 
   * @remarks
   * - After the key pair is imported, Alibaba Cloud ENS stores the public key. You must securely store the private key of the key pair.
   * - Only the ssh-rsa format is supported.
   * 
   * @param request - ImportKeyPairRequest
   * @returns ImportKeyPairResponse
   */
  async importKeyPair(request: $_model.ImportKeyPairRequest): Promise<$_model.ImportKeyPairResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.importKeyPairWithOptions(request, runtime);
  }

  /**
   * Creates a service-linked role (SLR) that grants ENS the permissions to manage your resources.
   * 
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns InitializeENSECKServiceRoleResponse
   */
  async initializeENSECKServiceRoleWithOptions(runtime: $dara.RuntimeOptions): Promise<$_model.InitializeENSECKServiceRoleResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "InitializeENSECKServiceRole",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.InitializeENSECKServiceRoleResponse>(await this.callApi(params, req, runtime), new $_model.InitializeENSECKServiceRoleResponse({}));
  }

  /**
   * Creates a service-linked role (SLR) that grants ENS the permissions to manage your resources.
   * @returns InitializeENSECKServiceRoleResponse
   */
  async initializeENSECKServiceRole(): Promise<$_model.InitializeENSECKServiceRoleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.initializeENSECKServiceRoleWithOptions(runtime);
  }

  /**
   * Installs components in an ECK cluster to enhance Kubernetes capabilities. ECK clusters support various components, such as managed core components, as well as application, logging and monitoring, networking, storage, and security components. You can call the InstallClusterAddons operation to install components by specifying the component name and version.
   * 
   * @remarks
   * - The rate limit is 10 calls per second per user.
   * - Cluster creation is an asynchronous operation. After the API call returns, wait 10 to 20 minutes for the cluster initialization to complete. During this process, you can call the DescribeClustersV1 operation to query the cluster creation status. After the cluster is created, you can call the DescribeClusterUserKubeconfig operation to obtain the cluster certificate.
   * 
   * @param tmpReq - InstallClusterAddonsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns InstallClusterAddonsResponse
   */
  async installClusterAddonsWithOptions(tmpReq: $_model.InstallClusterAddonsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.InstallClusterAddonsResponse> {
    tmpReq.validate();
    let request = new $_model.InstallClusterAddonsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.addons)) {
      request.addonsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.addons, "Addons", "json");
    }

    let query = { };
    if (!$dara.isNull(request.addonsShrink)) {
      query["Addons"] = request.addonsShrink;
    }

    if (!$dara.isNull(request.clusterId)) {
      query["ClusterId"] = request.clusterId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "InstallClusterAddons",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.InstallClusterAddonsResponse>(await this.callApi(params, req, runtime), new $_model.InstallClusterAddonsResponse({}));
  }

  /**
   * Installs components in an ECK cluster to enhance Kubernetes capabilities. ECK clusters support various components, such as managed core components, as well as application, logging and monitoring, networking, storage, and security components. You can call the InstallClusterAddons operation to install components by specifying the component name and version.
   * 
   * @remarks
   * - The rate limit is 10 calls per second per user.
   * - Cluster creation is an asynchronous operation. After the API call returns, wait 10 to 20 minutes for the cluster initialization to complete. During this process, you can call the DescribeClustersV1 operation to query the cluster creation status. After the cluster is created, you can call the DescribeClusterUserKubeconfig operation to obtain the cluster certificate.
   * 
   * @param request - InstallClusterAddonsRequest
   * @returns InstallClusterAddonsResponse
   */
  async installClusterAddons(request: $_model.InstallClusterAddonsRequest): Promise<$_model.InstallClusterAddonsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.installClusterAddonsWithOptions(request, runtime);
  }

  /**
   * Assigns public IP addresses to an EPN instance.
   * 
   * @param request - JoinPublicIpsToEpnInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns JoinPublicIpsToEpnInstanceResponse
   */
  async joinPublicIpsToEpnInstanceWithOptions(request: $_model.JoinPublicIpsToEpnInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.JoinPublicIpsToEpnInstanceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.EPNInstanceId)) {
      query["EPNInstanceId"] = request.EPNInstanceId;
    }

    if (!$dara.isNull(request.instanceInfos)) {
      query["InstanceInfos"] = request.instanceInfos;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "JoinPublicIpsToEpnInstance",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.JoinPublicIpsToEpnInstanceResponse>(await this.callApi(params, req, runtime), new $_model.JoinPublicIpsToEpnInstanceResponse({}));
  }

  /**
   * Assigns public IP addresses to an EPN instance.
   * 
   * @param request - JoinPublicIpsToEpnInstanceRequest
   * @returns JoinPublicIpsToEpnInstanceResponse
   */
  async joinPublicIpsToEpnInstance(request: $_model.JoinPublicIpsToEpnInstanceRequest): Promise<$_model.JoinPublicIpsToEpnInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.joinPublicIpsToEpnInstanceWithOptions(request, runtime);
  }

  /**
   * Adds an Edge Node Service (ENS) instance to a specified security group.
   * 
   * @remarks
   * Before you To add an instance to a security group, make sure that the instance is in the Stopped or Running state.
   * 
   * @param request - JoinSecurityGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns JoinSecurityGroupResponse
   */
  async joinSecurityGroupWithOptions(request: $_model.JoinSecurityGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.JoinSecurityGroupResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.networkInterfaceId)) {
      query["NetworkInterfaceId"] = request.networkInterfaceId;
    }

    if (!$dara.isNull(request.securityGroupId)) {
      query["SecurityGroupId"] = request.securityGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "JoinSecurityGroup",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.JoinSecurityGroupResponse>(await this.callApi(params, req, runtime), new $_model.JoinSecurityGroupResponse({}));
  }

  /**
   * Adds an Edge Node Service (ENS) instance to a specified security group.
   * 
   * @remarks
   * Before you To add an instance to a security group, make sure that the instance is in the Stopped or Running state.
   * 
   * @param request - JoinSecurityGroupRequest
   * @returns JoinSecurityGroupResponse
   */
  async joinSecurityGroup(request: $_model.JoinSecurityGroupRequest): Promise<$_model.JoinSecurityGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.joinSecurityGroupWithOptions(request, runtime);
  }

  /**
   * Joins vSwitches to an Edge Private Network (EPN) instance for networking.
   * 
   * @remarks
   * For the internal network connection and internal network connection with intelligent acceleration modes, instances in the vSwitch take effect automatically and do not require manual addition. For the intelligent acceleration public public mode, you only need to call the API operation to add instances to the public public mode instance information.
   * 
   * @param request - JoinVSwitchesToEpnInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns JoinVSwitchesToEpnInstanceResponse
   */
  async joinVSwitchesToEpnInstanceWithOptions(request: $_model.JoinVSwitchesToEpnInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.JoinVSwitchesToEpnInstanceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.EPNInstanceId)) {
      query["EPNInstanceId"] = request.EPNInstanceId;
    }

    if (!$dara.isNull(request.vSwitchesInfo)) {
      query["VSwitchesInfo"] = request.vSwitchesInfo;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "JoinVSwitchesToEpnInstance",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.JoinVSwitchesToEpnInstanceResponse>(await this.callApi(params, req, runtime), new $_model.JoinVSwitchesToEpnInstanceResponse({}));
  }

  /**
   * Joins vSwitches to an Edge Private Network (EPN) instance for networking.
   * 
   * @remarks
   * For the internal network connection and internal network connection with intelligent acceleration modes, instances in the vSwitch take effect automatically and do not require manual addition. For the intelligent acceleration public public mode, you only need to call the API operation to add instances to the public public mode instance information.
   * 
   * @param request - JoinVSwitchesToEpnInstanceRequest
   * @returns JoinVSwitchesToEpnInstanceResponse
   */
  async joinVSwitchesToEpnInstance(request: $_model.JoinVSwitchesToEpnInstanceRequest): Promise<$_model.JoinVSwitchesToEpnInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.joinVSwitchesToEpnInstanceWithOptions(request, runtime);
  }

  /**
   * Removes an ENS instance from the specified security group.
   * 
   * @remarks
   * The instance must be in the Stopped or Running state before you remove it from a security group.
   * 
   * @param request - LeaveSecurityGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns LeaveSecurityGroupResponse
   */
  async leaveSecurityGroupWithOptions(request: $_model.LeaveSecurityGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.LeaveSecurityGroupResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.networkInterfaceId)) {
      query["NetworkInterfaceId"] = request.networkInterfaceId;
    }

    if (!$dara.isNull(request.securityGroupId)) {
      query["SecurityGroupId"] = request.securityGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "LeaveSecurityGroup",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.LeaveSecurityGroupResponse>(await this.callApi(params, req, runtime), new $_model.LeaveSecurityGroupResponse({}));
  }

  /**
   * Removes an ENS instance from the specified security group.
   * 
   * @remarks
   * The instance must be in the Stopped or Running state before you remove it from a security group.
   * 
   * @param request - LeaveSecurityGroupRequest
   * @returns LeaveSecurityGroupResponse
   */
  async leaveSecurityGroup(request: $_model.LeaveSecurityGroupRequest): Promise<$_model.LeaveSecurityGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.leaveSecurityGroupWithOptions(request, runtime);
  }

  /**
   * Queries the associate information list of AIC public keys, and supports paging and paged query.
   * 
   * @param request - ListAICPublicKeyDeliveriesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAICPublicKeyDeliveriesResponse
   */
  async listAICPublicKeyDeliveriesWithOptions(request: $_model.ListAICPublicKeyDeliveriesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListAICPublicKeyDeliveriesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.keyGroup)) {
      query["KeyGroup"] = request.keyGroup;
    }

    if (!$dara.isNull(request.keyName)) {
      query["KeyName"] = request.keyName;
    }

    if (!$dara.isNull(request.keyType)) {
      query["KeyType"] = request.keyType;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAICPublicKeyDeliveries",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAICPublicKeyDeliveriesResponse>(await this.callApi(params, req, runtime), new $_model.ListAICPublicKeyDeliveriesResponse({}));
  }

  /**
   * Queries the associate information list of AIC public keys, and supports paging and paged query.
   * 
   * @param request - ListAICPublicKeyDeliveriesRequest
   * @returns ListAICPublicKeyDeliveriesResponse
   */
  async listAICPublicKeyDeliveries(request: $_model.ListAICPublicKeyDeliveriesRequest): Promise<$_model.ListAICPublicKeyDeliveriesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listAICPublicKeyDeliveriesWithOptions(request, runtime);
  }

  /**
   * Queries a list of AIC public keys that meet the specified conditions and supports paging.
   * 
   * @param request - ListAICPublicKeysRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAICPublicKeysResponse
   */
  async listAICPublicKeysWithOptions(request: $_model.ListAICPublicKeysRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListAICPublicKeysResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.keyGroup)) {
      query["KeyGroup"] = request.keyGroup;
    }

    if (!$dara.isNull(request.keyName)) {
      query["KeyName"] = request.keyName;
    }

    if (!$dara.isNull(request.keyType)) {
      query["KeyType"] = request.keyType;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAICPublicKeys",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAICPublicKeysResponse>(await this.callApi(params, req, runtime), new $_model.ListAICPublicKeysResponse({}));
  }

  /**
   * Queries a list of AIC public keys that meet the specified conditions and supports paging.
   * 
   * @param request - ListAICPublicKeysRequest
   * @returns ListAICPublicKeysResponse
   */
  async listAICPublicKeys(request: $_model.ListAICPublicKeysRequest): Promise<$_model.ListAICPublicKeysResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listAICPublicKeysWithOptions(request, runtime);
  }

  /**
   * Queries the details of cluster components.
   * 
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAddonsResponse
   */
  async listAddonsWithOptions(runtime: $dara.RuntimeOptions): Promise<$_model.ListAddonsResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "ListAddons",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAddonsResponse>(await this.callApi(params, req, runtime), new $_model.ListAddonsResponse({}));
  }

  /**
   * Queries the details of cluster components.
   * @returns ListAddonsResponse
   */
  async listAddons(): Promise<$_model.ListAddonsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listAddonsWithOptions(runtime);
  }

  /**
   * Lists the created applications.
   * 
   * @param request - ListApplicationsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListApplicationsResponse
   */
  async listApplicationsWithOptions(request: $_model.ListApplicationsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListApplicationsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appVersions)) {
      query["AppVersions"] = request.appVersions;
    }

    if (!$dara.isNull(request.clusterNames)) {
      query["ClusterNames"] = request.clusterNames;
    }

    if (!$dara.isNull(request.level)) {
      query["Level"] = request.level;
    }

    if (!$dara.isNull(request.maxDate)) {
      query["MaxDate"] = request.maxDate;
    }

    if (!$dara.isNull(request.minDate)) {
      query["MinDate"] = request.minDate;
    }

    if (!$dara.isNull(request.outAppInfoParams)) {
      query["OutAppInfoParams"] = request.outAppInfoParams;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListApplications",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListApplicationsResponse>(await this.callApi(params, req, runtime), new $_model.ListApplicationsResponse({}));
  }

  /**
   * Lists the created applications.
   * 
   * @param request - ListApplicationsRequest
   * @returns ListApplicationsResponse
   */
  async listApplications(request: $_model.ListApplicationsRequest): Promise<$_model.ListApplicationsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listApplicationsWithOptions(request, runtime);
  }

  /**
   * Queries all buckets of a user.
   * 
   * @param request - ListBucketsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListBucketsResponse
   */
  async listBucketsWithOptions(request: $_model.ListBucketsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListBucketsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.prefix)) {
      query["Prefix"] = request.prefix;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListBuckets",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListBucketsResponse>(await this.callApi(params, req, runtime), new $_model.ListBucketsResponse({}));
  }

  /**
   * Queries all buckets of a user.
   * 
   * @param request - ListBucketsRequest
   * @returns ListBucketsResponse
   */
  async listBuckets(request: $_model.ListBucketsRequest): Promise<$_model.ListBucketsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listBucketsWithOptions(request, runtime);
  }

  /**
   * Retrieves a list of installed add-on instances in a specified cluster and queries related information about the add-on instances, such as the add-on version and status.
   * 
   * @param request - ListClusterAddonInstancesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListClusterAddonInstancesResponse
   */
  async listClusterAddonInstancesWithOptions(request: $_model.ListClusterAddonInstancesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListClusterAddonInstancesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clusterId)) {
      query["ClusterId"] = request.clusterId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListClusterAddonInstances",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListClusterAddonInstancesResponse>(await this.callApi(params, req, runtime), new $_model.ListClusterAddonInstancesResponse({}));
  }

  /**
   * Retrieves a list of installed add-on instances in a specified cluster and queries related information about the add-on instances, such as the add-on version and status.
   * 
   * @param request - ListClusterAddonInstancesRequest
   * @returns ListClusterAddonInstancesResponse
   */
  async listClusterAddonInstances(request: $_model.ListClusterAddonInstancesRequest): Promise<$_model.ListClusterAddonInstancesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listClusterAddonInstancesWithOptions(request, runtime);
  }

  /**
   * Queries the information of all objects in a bucket.
   * 
   * @param request - ListObjectsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListObjectsResponse
   */
  async listObjectsWithOptions(request: $_model.ListObjectsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListObjectsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.bucketName)) {
      query["BucketName"] = request.bucketName;
    }

    if (!$dara.isNull(request.continuationToken)) {
      query["ContinuationToken"] = request.continuationToken;
    }

    if (!$dara.isNull(request.encodingType)) {
      query["EncodingType"] = request.encodingType;
    }

    if (!$dara.isNull(request.marker)) {
      query["Marker"] = request.marker;
    }

    if (!$dara.isNull(request.maxKeys)) {
      query["MaxKeys"] = request.maxKeys;
    }

    if (!$dara.isNull(request.prefix)) {
      query["Prefix"] = request.prefix;
    }

    if (!$dara.isNull(request.startAfter)) {
      query["StartAfter"] = request.startAfter;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListObjects",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListObjectsResponse>(await this.callApi(params, req, runtime), new $_model.ListObjectsResponse({}));
  }

  /**
   * Queries the information of all objects in a bucket.
   * 
   * @param request - ListObjectsRequest
   * @returns ListObjectsResponse
   */
  async listObjects(request: $_model.ListObjectsRequest): Promise<$_model.ListObjectsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listObjectsWithOptions(request, runtime);
  }

  /**
   * Lists all service capabilities.
   * 
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListProductAbilitiesResponse
   */
  async listProductAbilitiesWithOptions(runtime: $dara.RuntimeOptions): Promise<$_model.ListProductAbilitiesResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "ListProductAbilities",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListProductAbilitiesResponse>(await this.callApi(params, req, runtime), new $_model.ListProductAbilitiesResponse({}));
  }

  /**
   * Lists all service capabilities.
   * @returns ListProductAbilitiesResponse
   */
  async listProductAbilities(): Promise<$_model.ListProductAbilitiesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listProductAbilitiesWithOptions(runtime);
  }

  /**
   * Queries the tags bound to one or more Edge Node Service (ENS) resources. Currently, only instance resources are supported.
   * 
   * @param request - ListTagResourcesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListTagResourcesResponse
   */
  async listTagResourcesWithOptions(request: $_model.ListTagResourcesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListTagResourcesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.resourceId)) {
      query["ResourceId"] = request.resourceId;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["ResourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.tag)) {
      query["Tag"] = request.tag;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListTagResources",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListTagResourcesResponse>(await this.callApi(params, req, runtime), new $_model.ListTagResourcesResponse({}));
  }

  /**
   * Queries the tags bound to one or more Edge Node Service (ENS) resources. Currently, only instance resources are supported.
   * 
   * @param request - ListTagResourcesRequest
   * @returns ListTagResourcesResponse
   */
  async listTagResources(request: $_model.ListTagResourcesRequest): Promise<$_model.ListTagResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listTagResourcesWithOptions(request, runtime);
  }

  /**
   * Manages the logon of AIC instances by associating or dissociating instances based on uploaded AIC public keys.
   * 
   * @param request - ManageAICLoginRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ManageAICLoginResponse
   */
  async manageAICLoginWithOptions(request: $_model.ManageAICLoginRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ManageAICLoginResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.actionName)) {
      query["ActionName"] = request.actionName;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.keyGroup)) {
      query["KeyGroup"] = request.keyGroup;
    }

    if (!$dara.isNull(request.keyName)) {
      query["KeyName"] = request.keyName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ManageAICLogin",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ManageAICLoginResponse>(await this.callApi(params, req, runtime), new $_model.ManageAICLoginResponse({}));
  }

  /**
   * Manages the logon of AIC instances by associating or dissociating instances based on uploaded AIC public keys.
   * 
   * @param request - ManageAICLoginRequest
   * @returns ManageAICLoginResponse
   */
  async manageAICLogin(request: $_model.ManageAICLoginRequest): Promise<$_model.ManageAICLoginResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.manageAICLoginWithOptions(request, runtime);
  }

  /**
   * Modifies the specifications of an Android in Container (AIC) instance.
   * 
   * @param request - ModifyAICInstanceTypeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyAICInstanceTypeResponse
   */
  async modifyAICInstanceTypeWithOptions(request: $_model.ModifyAICInstanceTypeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyAICInstanceTypeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.environmentVar)) {
      query["EnvironmentVar"] = request.environmentVar;
    }

    if (!$dara.isNull(request.frequency)) {
      query["Frequency"] = request.frequency;
    }

    if (!$dara.isNull(request.imageId)) {
      query["ImageId"] = request.imageId;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.instanceType)) {
      query["InstanceType"] = request.instanceType;
    }

    if (!$dara.isNull(request.resolution)) {
      query["Resolution"] = request.resolution;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyAICInstanceType",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyAICInstanceTypeResponse>(await this.callApi(params, req, runtime), new $_model.ModifyAICInstanceTypeResponse({}));
  }

  /**
   * Modifies the specifications of an Android in Container (AIC) instance.
   * 
   * @param request - ModifyAICInstanceTypeRequest
   * @returns ModifyAICInstanceTypeResponse
   */
  async modifyAICInstanceType(request: $_model.ModifyAICInstanceTypeRequest): Promise<$_model.ModifyAICInstanceTypeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyAICInstanceTypeWithOptions(request, runtime);
  }

  /**
   * Modifies the configuration of an installed cluster add-on instance. Modifying the configuration may affect your services. Evaluate the impact, perform this operation during off-peak hours, and back up your data in advance.
   * 
   * @remarks
   * Modifies an installed add-on in an ECK cluster. The target cluster must be in the running state, and ComponentName must reference an installed add-on.
   * 
   * @param tmpReq - ModifyClusterAddonRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyClusterAddonResponse
   */
  async modifyClusterAddonWithOptions(tmpReq: $_model.ModifyClusterAddonRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyClusterAddonResponse> {
    tmpReq.validate();
    let request = new $_model.ModifyClusterAddonShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.addon)) {
      request.addonShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.addon, "Addon", "json");
    }

    let query = { };
    if (!$dara.isNull(request.addonShrink)) {
      query["Addon"] = request.addonShrink;
    }

    if (!$dara.isNull(request.clusterId)) {
      query["ClusterId"] = request.clusterId;
    }

    if (!$dara.isNull(request.componentName)) {
      query["ComponentName"] = request.componentName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyClusterAddon",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyClusterAddonResponse>(await this.callApi(params, req, runtime), new $_model.ModifyClusterAddonResponse({}));
  }

  /**
   * Modifies the configuration of an installed cluster add-on instance. Modifying the configuration may affect your services. Evaluate the impact, perform this operation during off-peak hours, and back up your data in advance.
   * 
   * @remarks
   * Modifies an installed add-on in an ECK cluster. The target cluster must be in the running state, and ComponentName must reference an installed add-on.
   * 
   * @param request - ModifyClusterAddonRequest
   * @returns ModifyClusterAddonResponse
   */
  async modifyClusterAddon(request: $_model.ModifyClusterAddonRequest): Promise<$_model.ModifyClusterAddonResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyClusterAddonWithOptions(request, runtime);
  }

  /**
   * Modifies the node configuration in a cluster node pool, such as kubelet configurations and node rotation configurations. Modifying node configurations changes the configurations in batches and restarts kubelet, which may affect node and workload operations. Perform this operation during off-peak hours.
   * 
   * @remarks
   * - Rate limit per user: 10 calls per second.
   * - Cluster creation is an asynchronous operation. After you call the API operation, you must wait 10 to 20 minutes for the cluster initialization to complete. During this process, you can call the DescribeClustersV1 operation to query the cluster creation status. After the cluster is created, you can call the DescribeClusterUserKubeconfig operation to obtain the cluster certificate.
   * 
   * @param tmpReq - ModifyClusterNodePoolRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyClusterNodePoolResponse
   */
  async modifyClusterNodePoolWithOptions(tmpReq: $_model.ModifyClusterNodePoolRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyClusterNodePoolResponse> {
    tmpReq.validate();
    let request = new $_model.ModifyClusterNodePoolShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.kubernetesConfig)) {
      request.kubernetesConfigShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.kubernetesConfig, "KubernetesConfig", "json");
    }

    if (!$dara.isNull(tmpReq.nodepoolInfo)) {
      request.nodepoolInfoShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.nodepoolInfo, "NodepoolInfo", "json");
    }

    if (!$dara.isNull(tmpReq.scalingGroup)) {
      request.scalingGroupShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.scalingGroup, "ScalingGroup", "json");
    }

    let query = { };
    if (!$dara.isNull(request.clusterId)) {
      query["ClusterId"] = request.clusterId;
    }

    if (!$dara.isNull(request.kubernetesConfigShrink)) {
      query["KubernetesConfig"] = request.kubernetesConfigShrink;
    }

    if (!$dara.isNull(request.nodepoolInfoShrink)) {
      query["NodepoolInfo"] = request.nodepoolInfoShrink;
    }

    if (!$dara.isNull(request.scalingGroupShrink)) {
      query["ScalingGroup"] = request.scalingGroupShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyClusterNodePool",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyClusterNodePoolResponse>(await this.callApi(params, req, runtime), new $_model.ModifyClusterNodePoolResponse({}));
  }

  /**
   * Modifies the node configuration in a cluster node pool, such as kubelet configurations and node rotation configurations. Modifying node configurations changes the configurations in batches and restarts kubelet, which may affect node and workload operations. Perform this operation during off-peak hours.
   * 
   * @remarks
   * - Rate limit per user: 10 calls per second.
   * - Cluster creation is an asynchronous operation. After you call the API operation, you must wait 10 to 20 minutes for the cluster initialization to complete. During this process, you can call the DescribeClustersV1 operation to query the cluster creation status. After the cluster is created, you can call the DescribeClusterUserKubeconfig operation to obtain the cluster certificate.
   * 
   * @param request - ModifyClusterNodePoolRequest
   * @returns ModifyClusterNodePoolResponse
   */
  async modifyClusterNodePool(request: $_model.ModifyClusterNodePoolRequest): Promise<$_model.ModifyClusterNodePoolResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyClusterNodePoolWithOptions(request, runtime);
  }

  /**
   * Modifies the name, description, and peak bandwidth of a specified elastic IP address (EIP).
   * 
   * @param request - ModifyEnsEipAddressAttributeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyEnsEipAddressAttributeResponse
   */
  async modifyEnsEipAddressAttributeWithOptions(request: $_model.ModifyEnsEipAddressAttributeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyEnsEipAddressAttributeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.allocationId)) {
      query["AllocationId"] = request.allocationId;
    }

    if (!$dara.isNull(request.bandwidth)) {
      query["Bandwidth"] = request.bandwidth;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyEnsEipAddressAttribute",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyEnsEipAddressAttributeResponse>(await this.callApi(params, req, runtime), new $_model.ModifyEnsEipAddressAttributeResponse({}));
  }

  /**
   * Modifies the name, description, and peak bandwidth of a specified elastic IP address (EIP).
   * 
   * @param request - ModifyEnsEipAddressAttributeRequest
   * @returns ModifyEnsEipAddressAttributeResponse
   */
  async modifyEnsEipAddressAttribute(request: $_model.ModifyEnsEipAddressAttributeRequest): Promise<$_model.ModifyEnsEipAddressAttributeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyEnsEipAddressAttributeWithOptions(request, runtime);
  }

  /**
   * Modifies the name and description of a custom route.
   * 
   * @param request - ModifyEnsRouteEntryRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyEnsRouteEntryResponse
   */
  async modifyEnsRouteEntryWithOptions(request: $_model.ModifyEnsRouteEntryRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyEnsRouteEntryResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.routeEntryId)) {
      query["RouteEntryId"] = request.routeEntryId;
    }

    if (!$dara.isNull(request.routeEntryName)) {
      query["RouteEntryName"] = request.routeEntryName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyEnsRouteEntry",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyEnsRouteEntryResponse>(await this.callApi(params, req, runtime), new $_model.ModifyEnsRouteEntryResponse({}));
  }

  /**
   * Modifies the name and description of a custom route.
   * 
   * @param request - ModifyEnsRouteEntryRequest
   * @returns ModifyEnsRouteEntryResponse
   */
  async modifyEnsRouteEntry(request: $_model.ModifyEnsRouteEntryRequest): Promise<$_model.ModifyEnsRouteEntryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyEnsRouteEntryWithOptions(request, runtime);
  }

  /**
   * Modifies an Edge Private Network (EPN) instance.
   * 
   * @param request - ModifyEpnInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyEpnInstanceResponse
   */
  async modifyEpnInstanceWithOptions(request: $_model.ModifyEpnInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyEpnInstanceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.EPNInstanceId)) {
      query["EPNInstanceId"] = request.EPNInstanceId;
    }

    if (!$dara.isNull(request.EPNInstanceName)) {
      query["EPNInstanceName"] = request.EPNInstanceName;
    }

    if (!$dara.isNull(request.internetMaxBandwidthOut)) {
      query["InternetMaxBandwidthOut"] = request.internetMaxBandwidthOut;
    }

    if (!$dara.isNull(request.networkingModel)) {
      query["NetworkingModel"] = request.networkingModel;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyEpnInstance",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyEpnInstanceResponse>(await this.callApi(params, req, runtime), new $_model.ModifyEpnInstanceResponse({}));
  }

  /**
   * Modifies an Edge Private Network (EPN) instance.
   * 
   * @param request - ModifyEpnInstanceRequest
   * @returns ModifyEpnInstanceResponse
   */
  async modifyEpnInstance(request: $_model.ModifyEpnInstanceRequest): Promise<$_model.ModifyEpnInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyEpnInstanceWithOptions(request, runtime);
  }

  /**
   * Modifies the description of a NAS file system.
   * 
   * @param request - ModifyFileSystemRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyFileSystemResponse
   */
  async modifyFileSystemWithOptions(request: $_model.ModifyFileSystemRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyFileSystemResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.ensRegionId)) {
      query["EnsRegionId"] = request.ensRegionId;
    }

    if (!$dara.isNull(request.fileSystemId)) {
      query["FileSystemId"] = request.fileSystemId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyFileSystem",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyFileSystemResponse>(await this.callApi(params, req, runtime), new $_model.ModifyFileSystemResponse({}));
  }

  /**
   * Modifies the description of a NAS file system.
   * 
   * @param request - ModifyFileSystemRequest
   * @returns ModifyFileSystemResponse
   */
  async modifyFileSystem(request: $_model.ModifyFileSystemRequest): Promise<$_model.ModifyFileSystemResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyFileSystemWithOptions(request, runtime);
  }

  /**
   * Modifies a Destination Network Address Translation (DNAT) rule.
   * 
   * @param request - ModifyForwardEntryRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyForwardEntryResponse
   */
  async modifyForwardEntryWithOptions(request: $_model.ModifyForwardEntryRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyForwardEntryResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.externalIp)) {
      query["ExternalIp"] = request.externalIp;
    }

    if (!$dara.isNull(request.externalPort)) {
      query["ExternalPort"] = request.externalPort;
    }

    if (!$dara.isNull(request.forwardEntryId)) {
      query["ForwardEntryId"] = request.forwardEntryId;
    }

    if (!$dara.isNull(request.forwardEntryName)) {
      query["ForwardEntryName"] = request.forwardEntryName;
    }

    if (!$dara.isNull(request.healthCheckPort)) {
      query["HealthCheckPort"] = request.healthCheckPort;
    }

    if (!$dara.isNull(request.internalIp)) {
      query["InternalIp"] = request.internalIp;
    }

    if (!$dara.isNull(request.internalPort)) {
      query["InternalPort"] = request.internalPort;
    }

    if (!$dara.isNull(request.ipProtocol)) {
      query["IpProtocol"] = request.ipProtocol;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyForwardEntry",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyForwardEntryResponse>(await this.callApi(params, req, runtime), new $_model.ModifyForwardEntryResponse({}));
  }

  /**
   * Modifies a Destination Network Address Translation (DNAT) rule.
   * 
   * @param request - ModifyForwardEntryRequest
   * @returns ModifyForwardEntryResponse
   */
  async modifyForwardEntry(request: $_model.ModifyForwardEntryRequest): Promise<$_model.ModifyForwardEntryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyForwardEntryWithOptions(request, runtime);
  }

  /**
   * Modifies the name of a high-availability virtual IP address (HAVIP).
   * 
   * @param request - ModifyHaVipAttributeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyHaVipAttributeResponse
   */
  async modifyHaVipAttributeWithOptions(request: $_model.ModifyHaVipAttributeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyHaVipAttributeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.haVipId)) {
      query["HaVipId"] = request.haVipId;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyHaVipAttribute",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyHaVipAttributeResponse>(await this.callApi(params, req, runtime), new $_model.ModifyHaVipAttributeResponse({}));
  }

  /**
   * Modifies the name of a high-availability virtual IP address (HAVIP).
   * 
   * @param request - ModifyHaVipAttributeRequest
   * @returns ModifyHaVipAttributeResponse
   */
  async modifyHaVipAttribute(request: $_model.ModifyHaVipAttributeRequest): Promise<$_model.ModifyHaVipAttributeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyHaVipAttributeWithOptions(request, runtime);
  }

  /**
   * Modifies the image attributes.
   * 
   * @param request - ModifyImageAttributeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyImageAttributeResponse
   */
  async modifyImageAttributeWithOptions(request: $_model.ModifyImageAttributeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyImageAttributeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.imageId)) {
      query["ImageId"] = request.imageId;
    }

    if (!$dara.isNull(request.imageName)) {
      query["ImageName"] = request.imageName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyImageAttribute",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyImageAttributeResponse>(await this.callApi(params, req, runtime), new $_model.ModifyImageAttributeResponse({}));
  }

  /**
   * Modifies the image attributes.
   * 
   * @param request - ModifyImageAttributeRequest
   * @returns ModifyImageAttributeResponse
   */
  async modifyImageAttribute(request: $_model.ModifyImageAttributeRequest): Promise<$_model.ModifyImageAttributeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyImageAttributeWithOptions(request, runtime);
  }

  /**
   * Shares or unshares an image.
   * 
   * @param request - ModifyImageSharePermissionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyImageSharePermissionResponse
   */
  async modifyImageSharePermissionWithOptions(request: $_model.ModifyImageSharePermissionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyImageSharePermissionResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.addAccounts)) {
      query["AddAccounts"] = request.addAccounts;
    }

    if (!$dara.isNull(request.imageId)) {
      query["ImageId"] = request.imageId;
    }

    if (!$dara.isNull(request.removeAccounts)) {
      query["RemoveAccounts"] = request.removeAccounts;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyImageSharePermission",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyImageSharePermissionResponse>(await this.callApi(params, req, runtime), new $_model.ModifyImageSharePermissionResponse({}));
  }

  /**
   * Shares or unshares an image.
   * 
   * @param request - ModifyImageSharePermissionRequest
   * @returns ModifyImageSharePermissionResponse
   */
  async modifyImageSharePermission(request: $_model.ModifyImageSharePermissionRequest): Promise<$_model.ModifyImageSharePermissionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyImageSharePermissionWithOptions(request, runtime);
  }

  /**
   * Modifies the attributes of an instance, including the instance password and name.
   * 
   * @remarks
   * - You cannot reset the instance password when the instance status is Starting.
   * - You cannot modify the instance password when the instance status is Running.
   * - After you reset the password, the instance automatically starts and the new password takes effect.
   * 
   * @param request - ModifyInstanceAttributeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyInstanceAttributeResponse
   */
  async modifyInstanceAttributeWithOptions(request: $_model.ModifyInstanceAttributeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyInstanceAttributeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.deletionProtection)) {
      query["DeletionProtection"] = request.deletionProtection;
    }

    if (!$dara.isNull(request.hostName)) {
      query["HostName"] = request.hostName;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.instanceName)) {
      query["InstanceName"] = request.instanceName;
    }

    if (!$dara.isNull(request.password)) {
      query["Password"] = request.password;
    }

    if (!$dara.isNull(request.userData)) {
      query["UserData"] = request.userData;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyInstanceAttribute",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyInstanceAttributeResponse>(await this.callApi(params, req, runtime), new $_model.ModifyInstanceAttributeResponse({}));
  }

  /**
   * Modifies the attributes of an instance, including the instance password and name.
   * 
   * @remarks
   * - You cannot reset the instance password when the instance status is Starting.
   * - You cannot modify the instance password when the instance status is Running.
   * - After you reset the password, the instance automatically starts and the new password takes effect.
   * 
   * @param request - ModifyInstanceAttributeRequest
   * @returns ModifyInstanceAttributeResponse
   */
  async modifyInstanceAttribute(request: $_model.ModifyInstanceAttributeRequest): Promise<$_model.ModifyInstanceAttributeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyInstanceAttributeWithOptions(request, runtime);
  }

  /**
   * Configures auto-renewal for instances.
   * 
   * @param request - ModifyInstanceAutoRenewAttributeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyInstanceAutoRenewAttributeResponse
   */
  async modifyInstanceAutoRenewAttributeWithOptions(request: $_model.ModifyInstanceAutoRenewAttributeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyInstanceAutoRenewAttributeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.autoRenew)) {
      query["AutoRenew"] = request.autoRenew;
    }

    if (!$dara.isNull(request.duration)) {
      query["Duration"] = request.duration;
    }

    if (!$dara.isNull(request.instanceIds)) {
      query["InstanceIds"] = request.instanceIds;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.renewalStatus)) {
      query["RenewalStatus"] = request.renewalStatus;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyInstanceAutoRenewAttribute",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyInstanceAutoRenewAttributeResponse>(await this.callApi(params, req, runtime), new $_model.ModifyInstanceAutoRenewAttributeResponse({}));
  }

  /**
   * Configures auto-renewal for instances.
   * 
   * @param request - ModifyInstanceAutoRenewAttributeRequest
   * @returns ModifyInstanceAutoRenewAttributeResponse
   */
  async modifyInstanceAutoRenewAttribute(request: $_model.ModifyInstanceAutoRenewAttributeRequest): Promise<$_model.ModifyInstanceAutoRenewAttributeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyInstanceAutoRenewAttributeWithOptions(request, runtime);
  }

  /**
   * Modifies the boot configuration of a heterogeneous instance (PCFarm bare metal instance).
   * 
   * @remarks
   * Modifies the boot configuration of a heterogeneous instance (PCFarm bare metal instance, where InstanceTypeFamily is pc_bmi). If the current state of the instance does not support this operation, the API returns IncorrectInstanceStatus.
   * 
   * @param request - ModifyInstanceBootConfigurationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyInstanceBootConfigurationResponse
   */
  async modifyInstanceBootConfigurationWithOptions(request: $_model.ModifyInstanceBootConfigurationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyInstanceBootConfigurationResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyInstanceBootConfiguration",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyInstanceBootConfigurationResponse>(await this.callApi(params, req, runtime), new $_model.ModifyInstanceBootConfigurationResponse({}));
  }

  /**
   * Modifies the boot configuration of a heterogeneous instance (PCFarm bare metal instance).
   * 
   * @remarks
   * Modifies the boot configuration of a heterogeneous instance (PCFarm bare metal instance, where InstanceTypeFamily is pc_bmi). If the current state of the instance does not support this operation, the API returns IncorrectInstanceStatus.
   * 
   * @param request - ModifyInstanceBootConfigurationRequest
   * @returns ModifyInstanceBootConfigurationResponse
   */
  async modifyInstanceBootConfiguration(request: $_model.ModifyInstanceBootConfigurationRequest): Promise<$_model.ModifyInstanceBootConfigurationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyInstanceBootConfigurationWithOptions(request, runtime);
  }

  /**
   * Modifies the billing method of one or more Edge Node Service (ENS) instances. You can convert instance-level pay-as-you-go instances to subscription instances and vice versa. For instance-level pay-as-you-go instances, you can also convert the pay-as-you-go cloud disks created with the instances to subscription cloud disks.
   * 
   * @remarks
   * Make sure that you fully understand the billing methods and pricing of ENS before you call this operation.
   * The target instance must be in the Running or Stopped state and have no overdue payments before you can change its billing method.
   * 
   * @param tmpReq - ModifyInstanceChargeTypeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyInstanceChargeTypeResponse
   */
  async modifyInstanceChargeTypeWithOptions(tmpReq: $_model.ModifyInstanceChargeTypeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyInstanceChargeTypeResponse> {
    tmpReq.validate();
    let request = new $_model.ModifyInstanceChargeTypeShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.instanceIds)) {
      request.instanceIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.instanceIds, "InstanceIds", "json");
    }

    let query = { };
    if (!$dara.isNull(request.autoPay)) {
      query["AutoPay"] = request.autoPay;
    }

    if (!$dara.isNull(request.autoRenew)) {
      query["AutoRenew"] = request.autoRenew;
    }

    if (!$dara.isNull(request.billingCycle)) {
      query["BillingCycle"] = request.billingCycle;
    }

    if (!$dara.isNull(request.includeDataDisks)) {
      query["IncludeDataDisks"] = request.includeDataDisks;
    }

    if (!$dara.isNull(request.instanceChargeType)) {
      query["InstanceChargeType"] = request.instanceChargeType;
    }

    if (!$dara.isNull(request.instanceIdsShrink)) {
      query["InstanceIds"] = request.instanceIdsShrink;
    }

    if (!$dara.isNull(request.period)) {
      query["Period"] = request.period;
    }

    if (!$dara.isNull(request.periodUnit)) {
      query["PeriodUnit"] = request.periodUnit;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyInstanceChargeType",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyInstanceChargeTypeResponse>(await this.callApi(params, req, runtime), new $_model.ModifyInstanceChargeTypeResponse({}));
  }

  /**
   * Modifies the billing method of one or more Edge Node Service (ENS) instances. You can convert instance-level pay-as-you-go instances to subscription instances and vice versa. For instance-level pay-as-you-go instances, you can also convert the pay-as-you-go cloud disks created with the instances to subscription cloud disks.
   * 
   * @remarks
   * Make sure that you fully understand the billing methods and pricing of ENS before you call this operation.
   * The target instance must be in the Running or Stopped state and have no overdue payments before you can change its billing method.
   * 
   * @param request - ModifyInstanceChargeTypeRequest
   * @returns ModifyInstanceChargeTypeResponse
   */
  async modifyInstanceChargeType(request: $_model.ModifyInstanceChargeTypeRequest): Promise<$_model.ModifyInstanceChargeTypeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyInstanceChargeTypeWithOptions(request, runtime);
  }

  /**
   * Modifies the private IP address and vSwitch of an Edge Node Service (ENS) instance.
   * 
   * @remarks
   * When you call this operation, the ENS instance must be in the Stopped state.
   * Note the following when you modify the attributes:
   * - Instance:
   *   - Instances associated with load balancing are not supported.
   * - Network:
   *   - Instances bound to an elastic IP address (EIP) are not supported.
   *   - Instances bound to a high-availability virtual IP address (HAVIP) are not supported.
   *   - Instances used as the next hop in a route table are not supported.
   *   - Instances bound to secondary elastic network interfaces (ENIs) are not supported.
   *   - Instances configured with secondary IP addresses are not supported.
   * 
   * @param request - ModifyInstanceNetworkAttributeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyInstanceNetworkAttributeResponse
   */
  async modifyInstanceNetworkAttributeWithOptions(request: $_model.ModifyInstanceNetworkAttributeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyInstanceNetworkAttributeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.privateIpAddress)) {
      query["PrivateIpAddress"] = request.privateIpAddress;
    }

    if (!$dara.isNull(request.vSwitchId)) {
      query["VSwitchId"] = request.vSwitchId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyInstanceNetworkAttribute",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyInstanceNetworkAttributeResponse>(await this.callApi(params, req, runtime), new $_model.ModifyInstanceNetworkAttributeResponse({}));
  }

  /**
   * Modifies the private IP address and vSwitch of an Edge Node Service (ENS) instance.
   * 
   * @remarks
   * When you call this operation, the ENS instance must be in the Stopped state.
   * Note the following when you modify the attributes:
   * - Instance:
   *   - Instances associated with load balancing are not supported.
   * - Network:
   *   - Instances bound to an elastic IP address (EIP) are not supported.
   *   - Instances bound to a high-availability virtual IP address (HAVIP) are not supported.
   *   - Instances used as the next hop in a route table are not supported.
   *   - Instances bound to secondary elastic network interfaces (ENIs) are not supported.
   *   - Instances configured with secondary IP addresses are not supported.
   * 
   * @param request - ModifyInstanceNetworkAttributeRequest
   * @returns ModifyInstanceNetworkAttributeResponse
   */
  async modifyInstanceNetworkAttribute(request: $_model.ModifyInstanceNetworkAttributeRequest): Promise<$_model.ModifyInstanceNetworkAttributeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyInstanceNetworkAttributeWithOptions(request, runtime);
  }

  /**
   * Invokes ModifyLoadBalancerAttribute to modify the information of a load balancing instance.
   * 
   * @remarks
   * - API call rate: 100 calls per second.
   * - Call rate per user: 10 calls per second.
   * 
   * @param request - ModifyLoadBalancerAttributeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyLoadBalancerAttributeResponse
   */
  async modifyLoadBalancerAttributeWithOptions(request: $_model.ModifyLoadBalancerAttributeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyLoadBalancerAttributeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.loadBalancerId)) {
      query["LoadBalancerId"] = request.loadBalancerId;
    }

    if (!$dara.isNull(request.loadBalancerName)) {
      query["LoadBalancerName"] = request.loadBalancerName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyLoadBalancerAttribute",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyLoadBalancerAttributeResponse>(await this.callApi(params, req, runtime), new $_model.ModifyLoadBalancerAttributeResponse({}));
  }

  /**
   * Invokes ModifyLoadBalancerAttribute to modify the information of a load balancing instance.
   * 
   * @remarks
   * - API call rate: 100 calls per second.
   * - Call rate per user: 10 calls per second.
   * 
   * @param request - ModifyLoadBalancerAttributeRequest
   * @returns ModifyLoadBalancerAttributeResponse
   */
  async modifyLoadBalancerAttribute(request: $_model.ModifyLoadBalancerAttributeRequest): Promise<$_model.ModifyLoadBalancerAttributeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyLoadBalancerAttributeWithOptions(request, runtime);
  }

  /**
   * Modifies the network information.
   * 
   * @remarks
   * - Rate limit: 100 requests per second.
   * - up to 5 times per second per user.
   * 
   * @param request - ModifyNetworkAttributeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyNetworkAttributeResponse
   */
  async modifyNetworkAttributeWithOptions(request: $_model.ModifyNetworkAttributeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyNetworkAttributeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.networkId)) {
      query["NetworkId"] = request.networkId;
    }

    if (!$dara.isNull(request.networkName)) {
      query["NetworkName"] = request.networkName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyNetworkAttribute",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyNetworkAttributeResponse>(await this.callApi(params, req, runtime), new $_model.ModifyNetworkAttributeResponse({}));
  }

  /**
   * Modifies the network information.
   * 
   * @remarks
   * - Rate limit: 100 requests per second.
   * - up to 5 times per second per user.
   * 
   * @param request - ModifyNetworkAttributeRequest
   * @returns ModifyNetworkAttributeResponse
   */
  async modifyNetworkAttribute(request: $_model.ModifyNetworkAttributeRequest): Promise<$_model.ModifyNetworkAttributeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyNetworkAttributeWithOptions(request, runtime);
  }

  /**
   * Modifies the attributes of an elastic network interface (ENI), such as its name and description.
   * 
   * @param request - ModifyNetworkInterfaceAttributeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyNetworkInterfaceAttributeResponse
   */
  async modifyNetworkInterfaceAttributeWithOptions(request: $_model.ModifyNetworkInterfaceAttributeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyNetworkInterfaceAttributeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.networkInterfaceId)) {
      query["NetworkInterfaceId"] = request.networkInterfaceId;
    }

    if (!$dara.isNull(request.networkInterfaceName)) {
      query["NetworkInterfaceName"] = request.networkInterfaceName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyNetworkInterfaceAttribute",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyNetworkInterfaceAttributeResponse>(await this.callApi(params, req, runtime), new $_model.ModifyNetworkInterfaceAttributeResponse({}));
  }

  /**
   * Modifies the attributes of an elastic network interface (ENI), such as its name and description.
   * 
   * @param request - ModifyNetworkInterfaceAttributeRequest
   * @returns ModifyNetworkInterfaceAttributeResponse
   */
  async modifyNetworkInterfaceAttribute(request: $_model.ModifyNetworkInterfaceAttributeRequest): Promise<$_model.ModifyNetworkInterfaceAttributeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyNetworkInterfaceAttributeWithOptions(request, runtime);
  }

  /**
   * Calls ModifyPrepayInstanceSpec to upgrade or downgrade the instance type of a subscription ENS instance. The new instance type takes effect for the entire lifecycle of the instance.
   * 
   * @remarks
   * Modifies the instance type of a subscription instance. Before calling this operation, stop the instance by calling StopInstance. After the specification change is complete, start the instance by calling StartInstance.
   * 
   * @param request - ModifyPrepayInstanceSpecRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyPrepayInstanceSpecResponse
   */
  async modifyPrepayInstanceSpecWithOptions(request: $_model.ModifyPrepayInstanceSpecRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyPrepayInstanceSpecResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.instanceType)) {
      query["InstanceType"] = request.instanceType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyPrepayInstanceSpec",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyPrepayInstanceSpecResponse>(await this.callApi(params, req, runtime), new $_model.ModifyPrepayInstanceSpecResponse({}));
  }

  /**
   * Calls ModifyPrepayInstanceSpec to upgrade or downgrade the instance type of a subscription ENS instance. The new instance type takes effect for the entire lifecycle of the instance.
   * 
   * @remarks
   * Modifies the instance type of a subscription instance. Before calling this operation, stop the instance by calling StopInstance. After the specification change is complete, start the instance by calling StartInstance.
   * 
   * @param request - ModifyPrepayInstanceSpecRequest
   * @returns ModifyPrepayInstanceSpecResponse
   */
  async modifyPrepayInstanceSpec(request: $_model.ModifyPrepayInstanceSpecRequest): Promise<$_model.ModifyPrepayInstanceSpecResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyPrepayInstanceSpecWithOptions(request, runtime);
  }

  /**
   * Modifies the information about a security group.
   * 
   * @remarks
   * - Rate limit: 100 requests per second.
   * - up to 5 times per second per user.
   * 
   * @param request - ModifySecurityGroupAttributeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifySecurityGroupAttributeResponse
   */
  async modifySecurityGroupAttributeWithOptions(request: $_model.ModifySecurityGroupAttributeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifySecurityGroupAttributeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.securityGroupId)) {
      query["SecurityGroupId"] = request.securityGroupId;
    }

    if (!$dara.isNull(request.securityGroupName)) {
      query["SecurityGroupName"] = request.securityGroupName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifySecurityGroupAttribute",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifySecurityGroupAttributeResponse>(await this.callApi(params, req, runtime), new $_model.ModifySecurityGroupAttributeResponse({}));
  }

  /**
   * Modifies the information about a security group.
   * 
   * @remarks
   * - Rate limit: 100 requests per second.
   * - up to 5 times per second per user.
   * 
   * @param request - ModifySecurityGroupAttributeRequest
   * @returns ModifySecurityGroupAttributeResponse
   */
  async modifySecurityGroupAttribute(request: $_model.ModifySecurityGroupAttributeRequest): Promise<$_model.ModifySecurityGroupAttributeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifySecurityGroupAttributeWithOptions(request, runtime);
  }

  /**
   * Modifies the attributes of a snapshot.
   * 
   * @param request - ModifySnapshotAttributeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifySnapshotAttributeResponse
   */
  async modifySnapshotAttributeWithOptions(request: $_model.ModifySnapshotAttributeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifySnapshotAttributeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.snapshotId)) {
      query["SnapshotId"] = request.snapshotId;
    }

    if (!$dara.isNull(request.snapshotName)) {
      query["SnapshotName"] = request.snapshotName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifySnapshotAttribute",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifySnapshotAttributeResponse>(await this.callApi(params, req, runtime), new $_model.ModifySnapshotAttributeResponse({}));
  }

  /**
   * Modifies the attributes of a snapshot.
   * 
   * @param request - ModifySnapshotAttributeRequest
   * @returns ModifySnapshotAttributeResponse
   */
  async modifySnapshotAttribute(request: $_model.ModifySnapshotAttributeRequest): Promise<$_model.ModifySnapshotAttributeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifySnapshotAttributeWithOptions(request, runtime);
  }

  /**
   * Invoke the ModifySnatEntry API to modify an SNAT entry.
   * 
   * @param request - ModifySnatEntryRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifySnatEntryResponse
   */
  async modifySnatEntryWithOptions(request: $_model.ModifySnatEntryRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifySnatEntryResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.eipAffinity)) {
      query["EipAffinity"] = request.eipAffinity;
    }

    if (!$dara.isNull(request.ispAffinity)) {
      query["IspAffinity"] = request.ispAffinity;
    }

    if (!$dara.isNull(request.snatEntryId)) {
      query["SnatEntryId"] = request.snatEntryId;
    }

    if (!$dara.isNull(request.snatEntryName)) {
      query["SnatEntryName"] = request.snatEntryName;
    }

    if (!$dara.isNull(request.snatIp)) {
      query["SnatIp"] = request.snatIp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifySnatEntry",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifySnatEntryResponse>(await this.callApi(params, req, runtime), new $_model.ModifySnatEntryResponse({}));
  }

  /**
   * Invoke the ModifySnatEntry API to modify an SNAT entry.
   * 
   * @param request - ModifySnatEntryRequest
   * @returns ModifySnatEntryResponse
   */
  async modifySnatEntry(request: $_model.ModifySnatEntryRequest): Promise<$_model.ModifySnatEntryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifySnatEntryWithOptions(request, runtime);
  }

  /**
   * Modifies the attributes of a vSwitch.
   * 
   * @remarks
   * - API rate limit: 100 calls per second.
   * - Rate limit per user: 5 calls per second.
   * 
   * @param request - ModifyVSwitchAttributeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyVSwitchAttributeResponse
   */
  async modifyVSwitchAttributeWithOptions(request: $_model.ModifyVSwitchAttributeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyVSwitchAttributeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.enableIPv6)) {
      query["EnableIPv6"] = request.enableIPv6;
    }

    if (!$dara.isNull(request.ipv6CidrBlock)) {
      query["Ipv6CidrBlock"] = request.ipv6CidrBlock;
    }

    if (!$dara.isNull(request.vSwitchId)) {
      query["VSwitchId"] = request.vSwitchId;
    }

    if (!$dara.isNull(request.vSwitchName)) {
      query["VSwitchName"] = request.vSwitchName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyVSwitchAttribute",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyVSwitchAttributeResponse>(await this.callApi(params, req, runtime), new $_model.ModifyVSwitchAttributeResponse({}));
  }

  /**
   * Modifies the attributes of a vSwitch.
   * 
   * @remarks
   * - API rate limit: 100 calls per second.
   * - Rate limit per user: 5 calls per second.
   * 
   * @param request - ModifyVSwitchAttributeRequest
   * @returns ModifyVSwitchAttributeResponse
   */
  async modifyVSwitchAttribute(request: $_model.ModifyVSwitchAttributeRequest): Promise<$_model.ModifyVSwitchAttributeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyVSwitchAttributeWithOptions(request, runtime);
  }

  /**
   * Deploys the attached SDG to the corresponding AIC.
   * 
   * @param tmpReq - MountInstanceSDGRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns MountInstanceSDGResponse
   */
  async mountInstanceSDGWithOptions(tmpReq: $_model.MountInstanceSDGRequest, runtime: $dara.RuntimeOptions): Promise<$_model.MountInstanceSDGResponse> {
    tmpReq.validate();
    let request = new $_model.MountInstanceSDGShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.instanceIds)) {
      request.instanceIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.instanceIds, "InstanceIds", "json");
    }

    let query = { };
    if (!$dara.isNull(request.instanceIdsShrink)) {
      query["InstanceIds"] = request.instanceIdsShrink;
    }

    if (!$dara.isNull(request.SDGId)) {
      query["SDGId"] = request.SDGId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "MountInstanceSDG",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.MountInstanceSDGResponse>(await this.callApi(params, req, runtime), new $_model.MountInstanceSDGResponse({}));
  }

  /**
   * Deploys the attached SDG to the corresponding AIC.
   * 
   * @param request - MountInstanceSDGRequest
   * @returns MountInstanceSDGResponse
   */
  async mountInstanceSDG(request: $_model.MountInstanceSDGRequest): Promise<$_model.MountInstanceSDGResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.mountInstanceSDGWithOptions(request, runtime);
  }

  /**
   * Preloads an SDG.
   * 
   * @param tmpReq - PreloadRegionSDGRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PreloadRegionSDGResponse
   */
  async preloadRegionSDGWithOptions(tmpReq: $_model.PreloadRegionSDGRequest, runtime: $dara.RuntimeOptions): Promise<$_model.PreloadRegionSDGResponse> {
    tmpReq.validate();
    let request = new $_model.PreloadRegionSDGShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.destinationRegionIds)) {
      request.destinationRegionIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.destinationRegionIds, "DestinationRegionIds", "json");
    }

    if (!$dara.isNull(tmpReq.namespaces)) {
      request.namespacesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.namespaces, "Namespaces", "json");
    }

    let query = { };
    if (!$dara.isNull(request.destinationRegionIdsShrink)) {
      query["DestinationRegionIds"] = request.destinationRegionIdsShrink;
    }

    if (!$dara.isNull(request.diskType)) {
      query["DiskType"] = request.diskType;
    }

    if (!$dara.isNull(request.namespacesShrink)) {
      query["Namespaces"] = request.namespacesShrink;
    }

    if (!$dara.isNull(request.redundantNum)) {
      query["RedundantNum"] = request.redundantNum;
    }

    if (!$dara.isNull(request.SDGId)) {
      query["SDGId"] = request.SDGId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "PreloadRegionSDG",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.PreloadRegionSDGResponse>(await this.callApi(params, req, runtime), new $_model.PreloadRegionSDGResponse({}));
  }

  /**
   * Preloads an SDG.
   * 
   * @param request - PreloadRegionSDGRequest
   * @returns PreloadRegionSDGResponse
   */
  async preloadRegionSDG(request: $_model.PreloadRegionSDGRequest): Promise<$_model.PreloadRegionSDGResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.preloadRegionSDGWithOptions(request, runtime);
  }

  /**
   * Prepares for an upload and retrieves information about the physical storage location.
   * 
   * @param request - PrepareUploadRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PrepareUploadResponse
   */
  async prepareUploadWithOptions(request: $_model.PrepareUploadRequest, runtime: $dara.RuntimeOptions): Promise<$_model.PrepareUploadResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.bucketName)) {
      query["BucketName"] = request.bucketName;
    }

    if (!$dara.isNull(request.clientIp)) {
      query["ClientIp"] = request.clientIp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "PrepareUpload",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.PrepareUploadResponse>(await this.callApi(params, req, runtime), new $_model.PrepareUploadResponse({}));
  }

  /**
   * Prepares for an upload and retrieves information about the physical storage location.
   * 
   * @param request - PrepareUploadRequest
   * @returns PrepareUploadResponse
   */
  async prepareUpload(request: $_model.PrepareUploadRequest): Promise<$_model.PrepareUploadResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.prepareUploadWithOptions(request, runtime);
  }

  /**
   * Pre-pushes the business or service data of an application to a file server.
   * 
   * @param request - PushApplicationDataRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PushApplicationDataResponse
   */
  async pushApplicationDataWithOptions(request: $_model.PushApplicationDataRequest, runtime: $dara.RuntimeOptions): Promise<$_model.PushApplicationDataResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appId)) {
      query["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.data)) {
      query["Data"] = request.data;
    }

    if (!$dara.isNull(request.pushStrategy)) {
      query["PushStrategy"] = request.pushStrategy;
    }

    if (!$dara.isNull(request.timeout)) {
      query["Timeout"] = request.timeout;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "PushApplicationData",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.PushApplicationDataResponse>(await this.callApi(params, req, runtime), new $_model.PushApplicationDataResponse({}));
  }

  /**
   * Pre-pushes the business or service data of an application to a file server.
   * 
   * @param request - PushApplicationDataRequest
   * @returns PushApplicationDataResponse
   */
  async pushApplicationData(request: $_model.PushApplicationDataRequest): Promise<$_model.PushApplicationDataResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.pushApplicationDataWithOptions(request, runtime);
  }

  /**
   * Create a bucket for collaborative storage.
   * 
   * @param request - PutBucketRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PutBucketResponse
   */
  async putBucketWithOptions(request: $_model.PutBucketRequest, runtime: $dara.RuntimeOptions): Promise<$_model.PutBucketResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.bucketAcl)) {
      query["BucketAcl"] = request.bucketAcl;
    }

    if (!$dara.isNull(request.bucketName)) {
      query["BucketName"] = request.bucketName;
    }

    if (!$dara.isNull(request.comment)) {
      query["Comment"] = request.comment;
    }

    if (!$dara.isNull(request.dispatchScope)) {
      query["DispatchScope"] = request.dispatchScope;
    }

    if (!$dara.isNull(request.ensRegionId)) {
      query["EnsRegionId"] = request.ensRegionId;
    }

    if (!$dara.isNull(request.logicalBucketType)) {
      query["LogicalBucketType"] = request.logicalBucketType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "PutBucket",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.PutBucketResponse>(await this.callApi(params, req, runtime), new $_model.PutBucketResponse({}));
  }

  /**
   * Create a bucket for collaborative storage.
   * 
   * @param request - PutBucketRequest
   * @returns PutBucketResponse
   */
  async putBucket(request: $_model.PutBucketRequest): Promise<$_model.PutBucketResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.putBucketWithOptions(request, runtime);
  }

  /**
   * Modifies the access control list (ACL) of a bucket.
   * 
   * @param request - PutBucketAclRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PutBucketAclResponse
   */
  async putBucketAclWithOptions(request: $_model.PutBucketAclRequest, runtime: $dara.RuntimeOptions): Promise<$_model.PutBucketAclResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.bucketAcl)) {
      query["BucketAcl"] = request.bucketAcl;
    }

    if (!$dara.isNull(request.bucketName)) {
      query["BucketName"] = request.bucketName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "PutBucketAcl",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.PutBucketAclResponse>(await this.callApi(params, req, runtime), new $_model.PutBucketAclResponse({}));
  }

  /**
   * Modifies the access control list (ACL) of a bucket.
   * 
   * @param request - PutBucketAclRequest
   * @returns PutBucketAclResponse
   */
  async putBucketAcl(request: $_model.PutBucketAclRequest): Promise<$_model.PutBucketAclResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.putBucketAclWithOptions(request, runtime);
  }

  /**
   * Configures lifecycle rules for objects.
   * 
   * @remarks
   * - Up to 1,000 rules are supported.
   * - If an object matches multiple rules, the rule with the earliest expiration time takes precedence.
   * 
   * @param request - PutBucketLifecycleRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PutBucketLifecycleResponse
   */
  async putBucketLifecycleWithOptions(request: $_model.PutBucketLifecycleRequest, runtime: $dara.RuntimeOptions): Promise<$_model.PutBucketLifecycleResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.allowSameActionOverlap)) {
      query["AllowSameActionOverlap"] = request.allowSameActionOverlap;
    }

    if (!$dara.isNull(request.bucketName)) {
      query["BucketName"] = request.bucketName;
    }

    if (!$dara.isNull(request.createdBeforeDate)) {
      query["CreatedBeforeDate"] = request.createdBeforeDate;
    }

    if (!$dara.isNull(request.expirationDays)) {
      query["ExpirationDays"] = request.expirationDays;
    }

    if (!$dara.isNull(request.prefix)) {
      query["Prefix"] = request.prefix;
    }

    if (!$dara.isNull(request.ruleId)) {
      query["RuleId"] = request.ruleId;
    }

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "PutBucketLifecycle",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.PutBucketLifecycleResponse>(await this.callApi(params, req, runtime), new $_model.PutBucketLifecycleResponse({}));
  }

  /**
   * Configures lifecycle rules for objects.
   * 
   * @remarks
   * - Up to 1,000 rules are supported.
   * - If an object matches multiple rules, the rule with the earliest expiration time takes precedence.
   * 
   * @param request - PutBucketLifecycleRequest
   * @returns PutBucketLifecycleResponse
   */
  async putBucketLifecycle(request: $_model.PutBucketLifecycleRequest): Promise<$_model.PutBucketLifecycleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.putBucketLifecycleWithOptions(request, runtime);
  }

  /**
   * Initializes a disk.
   * 
   * @param request - ReInitDiskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ReInitDiskResponse
   */
  async reInitDiskWithOptions(request: $_model.ReInitDiskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ReInitDiskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.diskId)) {
      query["DiskId"] = request.diskId;
    }

    if (!$dara.isNull(request.imageId)) {
      query["ImageId"] = request.imageId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ReInitDisk",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ReInitDiskResponse>(await this.callApi(params, req, runtime), new $_model.ReInitDiskResponse({}));
  }

  /**
   * Initializes a disk.
   * 
   * @param request - ReInitDiskRequest
   * @returns ReInitDiskResponse
   */
  async reInitDisk(request: $_model.ReInitDiskRequest): Promise<$_model.ReInitDiskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.reInitDiskWithOptions(request, runtime);
  }

  /**
   * Restarts an Android in Container (AIC) instance.
   * 
   * @param tmpReq - RebootAICInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RebootAICInstanceResponse
   */
  async rebootAICInstanceWithOptions(tmpReq: $_model.RebootAICInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RebootAICInstanceResponse> {
    tmpReq.validate();
    let request = new $_model.RebootAICInstanceShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.instanceIds)) {
      request.instanceIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.instanceIds, "InstanceIds", "json");
    }

    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RebootAICInstance",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RebootAICInstanceResponse>(await this.callApi(params, req, runtime), new $_model.RebootAICInstanceResponse({}));
  }

  /**
   * Restarts an Android in Container (AIC) instance.
   * 
   * @param request - RebootAICInstanceRequest
   * @returns RebootAICInstanceResponse
   */
  async rebootAICInstance(request: $_model.RebootAICInstanceRequest): Promise<$_model.RebootAICInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.rebootAICInstanceWithOptions(request, runtime);
  }

  /**
   * Restarts an AIC server.
   * 
   * @param request - RebootARMServerInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RebootARMServerInstanceResponse
   */
  async rebootARMServerInstanceWithOptions(request: $_model.RebootARMServerInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RebootARMServerInstanceResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RebootARMServerInstance",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RebootARMServerInstanceResponse>(await this.callApi(params, req, runtime), new $_model.RebootARMServerInstanceResponse({}));
  }

  /**
   * Restarts an AIC server.
   * 
   * @param request - RebootARMServerInstanceRequest
   * @returns RebootARMServerInstanceResponse
   */
  async rebootARMServerInstance(request: $_model.RebootARMServerInstanceRequest): Promise<$_model.RebootARMServerInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.rebootARMServerInstanceWithOptions(request, runtime);
  }

  /**
   * Reboots an instance.
   * 
   * @remarks
   * - Only instances that are in the Running state can be restarted.
   * - If the operation is successful, the status of the instance becomes Starting.
   * 
   * @param request - RebootInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RebootInstanceResponse
   */
  async rebootInstanceWithOptions(request: $_model.RebootInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RebootInstanceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.forceStop)) {
      query["ForceStop"] = request.forceStop;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RebootInstance",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RebootInstanceResponse>(await this.callApi(params, req, runtime), new $_model.RebootInstanceResponse({}));
  }

  /**
   * Reboots an instance.
   * 
   * @remarks
   * - Only instances that are in the Running state can be restarted.
   * - If the operation is successful, the status of the instance becomes Starting.
   * 
   * @param request - RebootInstanceRequest
   * @returns RebootInstanceResponse
   */
  async rebootInstance(request: $_model.RebootInstanceRequest): Promise<$_model.RebootInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.rebootInstanceWithOptions(request, runtime);
  }

  /**
   * 选择批量实例进行重启操作
   * 
   * @param tmpReq - RebootInstancesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RebootInstancesResponse
   */
  async rebootInstancesWithOptions(tmpReq: $_model.RebootInstancesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RebootInstancesResponse> {
    tmpReq.validate();
    let request = new $_model.RebootInstancesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.instanceIds)) {
      request.instanceIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.instanceIds, "InstanceIds", "simple");
    }

    let query = { };
    if (!$dara.isNull(request.instanceIdsShrink)) {
      query["InstanceIds"] = request.instanceIdsShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RebootInstances",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RebootInstancesResponse>(await this.callApi(params, req, runtime), new $_model.RebootInstancesResponse({}));
  }

  /**
   * 选择批量实例进行重启操作
   * 
   * @param request - RebootInstancesRequest
   * @returns RebootInstancesResponse
   */
  async rebootInstances(request: $_model.RebootInstancesRequest): Promise<$_model.RebootInstancesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.rebootInstancesWithOptions(request, runtime);
  }

  /**
   * Resumes an AIC on a card by calling RecoverAICInstance.
   * 
   * @param request - RecoverAICInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RecoverAICInstanceResponse
   */
  async recoverAICInstanceWithOptions(request: $_model.RecoverAICInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RecoverAICInstanceResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RecoverAICInstance",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RecoverAICInstanceResponse>(await this.callApi(params, req, runtime), new $_model.RecoverAICInstanceResponse({}));
  }

  /**
   * Resumes an AIC on a card by calling RecoverAICInstance.
   * 
   * @param request - RecoverAICInstanceRequest
   * @returns RecoverAICInstanceResponse
   */
  async recoverAICInstance(request: $_model.RecoverAICInstanceRequest): Promise<$_model.RecoverAICInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.recoverAICInstanceWithOptions(request, runtime);
  }

  /**
   * Resets an instance based on specific parameters.
   * 
   * @param request - ReinitInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ReinitInstanceResponse
   */
  async reinitInstanceWithOptions(request: $_model.ReinitInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ReinitInstanceResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.imageId)) {
      body["ImageId"] = request.imageId;
    }

    if (!$dara.isNull(request.instanceId)) {
      body["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.password)) {
      body["Password"] = request.password;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ReinitInstance",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ReinitInstanceResponse>(await this.callApi(params, req, runtime), new $_model.ReinitInstanceResponse({}));
  }

  /**
   * Resets an instance based on specific parameters.
   * 
   * @param request - ReinitInstanceRequest
   * @returns ReinitInstanceResponse
   */
  async reinitInstance(request: $_model.ReinitInstanceRequest): Promise<$_model.ReinitInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.reinitInstanceWithOptions(request, runtime);
  }

  /**
   * 选择批量实例进行重置操作
   * 
   * @param tmpReq - ReinitInstancesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ReinitInstancesResponse
   */
  async reinitInstancesWithOptions(tmpReq: $_model.ReinitInstancesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ReinitInstancesResponse> {
    tmpReq.validate();
    let request = new $_model.ReinitInstancesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.instanceIds)) {
      request.instanceIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.instanceIds, "InstanceIds", "simple");
    }

    let query = { };
    if (!$dara.isNull(request.imageId)) {
      query["ImageId"] = request.imageId;
    }

    if (!$dara.isNull(request.instanceIdsShrink)) {
      query["InstanceIds"] = request.instanceIdsShrink;
    }

    if (!$dara.isNull(request.password)) {
      query["Password"] = request.password;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ReinitInstances",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ReinitInstancesResponse>(await this.callApi(params, req, runtime), new $_model.ReinitInstancesResponse({}));
  }

  /**
   * 选择批量实例进行重置操作
   * 
   * @param request - ReinitInstancesRequest
   * @returns ReinitInstancesResponse
   */
  async reinitInstances(request: $_model.ReinitInstancesRequest): Promise<$_model.ReinitInstancesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.reinitInstancesWithOptions(request, runtime);
  }

  /**
   * Releases an AIC on a card.
   * 
   * @param request - ReleaseAICInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ReleaseAICInstanceResponse
   */
  async releaseAICInstanceWithOptions(request: $_model.ReleaseAICInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ReleaseAICInstanceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.serverId)) {
      query["ServerId"] = request.serverId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ReleaseAICInstance",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ReleaseAICInstanceResponse>(await this.callApi(params, req, runtime), new $_model.ReleaseAICInstanceResponse({}));
  }

  /**
   * Releases an AIC on a card.
   * 
   * @param request - ReleaseAICInstanceRequest
   * @returns ReleaseAICInstanceResponse
   */
  async releaseAICInstance(request: $_model.ReleaseAICInstanceRequest): Promise<$_model.ReleaseAICInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.releaseAICInstanceWithOptions(request, runtime);
  }

  /**
   * Releases a cloud application server.
   * 
   * @param request - ReleaseARMServerInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ReleaseARMServerInstanceResponse
   */
  async releaseARMServerInstanceWithOptions(request: $_model.ReleaseARMServerInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ReleaseARMServerInstanceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ReleaseARMServerInstance",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ReleaseARMServerInstanceResponse>(await this.callApi(params, req, runtime), new $_model.ReleaseARMServerInstanceResponse({}));
  }

  /**
   * Releases a cloud application server.
   * 
   * @param request - ReleaseARMServerInstanceRequest
   * @returns ReleaseARMServerInstanceResponse
   */
  async releaseARMServerInstance(request: $_model.ReleaseARMServerInstanceRequest): Promise<$_model.ReleaseARMServerInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.releaseARMServerInstanceWithOptions(request, runtime);
  }

  /**
   * Releases an instance. to release only Elastic IP Addresses (EIPs), Edge Load Balancer (ELB) instances, and cloud disk-based instances. We recommend that you call service-specific operations to release or unsubscribe from instances.
   * 
   * @remarks
   * - up to 10,000 times per second per account.
   * - The maximum number of times that each user can call this operation per second is 50.
   * 
   * @param request - ReleaseInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ReleaseInstanceResponse
   */
  async releaseInstanceWithOptions(request: $_model.ReleaseInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ReleaseInstanceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ReleaseInstance",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ReleaseInstanceResponse>(await this.callApi(params, req, runtime), new $_model.ReleaseInstanceResponse({}));
  }

  /**
   * Releases an instance. to release only Elastic IP Addresses (EIPs), Edge Load Balancer (ELB) instances, and cloud disk-based instances. We recommend that you call service-specific operations to release or unsubscribe from instances.
   * 
   * @remarks
   * - up to 10,000 times per second per account.
   * - The maximum number of times that each user can call this operation per second is 50.
   * 
   * @param request - ReleaseInstanceRequest
   * @returns ReleaseInstanceResponse
   */
  async releaseInstance(request: $_model.ReleaseInstanceRequest): Promise<$_model.ReleaseInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.releaseInstanceWithOptions(request, runtime);
  }

  /**
   * Deletes a pay-as-you-go instance.
   * 
   * @param request - ReleasePostPaidInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ReleasePostPaidInstanceResponse
   */
  async releasePostPaidInstanceWithOptions(request: $_model.ReleasePostPaidInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ReleasePostPaidInstanceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ReleasePostPaidInstance",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ReleasePostPaidInstanceResponse>(await this.callApi(params, req, runtime), new $_model.ReleasePostPaidInstanceResponse({}));
  }

  /**
   * Deletes a pay-as-you-go instance.
   * 
   * @param request - ReleasePostPaidInstanceRequest
   * @returns ReleasePostPaidInstanceResponse
   */
  async releasePostPaidInstance(request: $_model.ReleasePostPaidInstanceRequest): Promise<$_model.ReleasePostPaidInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.releasePostPaidInstanceWithOptions(request, runtime);
  }

  /**
   * Call ReleasePrePaidInstance to delete a subscription instance.
   * 
   * @param request - ReleasePrePaidInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ReleasePrePaidInstanceResponse
   */
  async releasePrePaidInstanceWithOptions(request: $_model.ReleasePrePaidInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ReleasePrePaidInstanceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ReleasePrePaidInstance",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ReleasePrePaidInstanceResponse>(await this.callApi(params, req, runtime), new $_model.ReleasePrePaidInstanceResponse({}));
  }

  /**
   * Call ReleasePrePaidInstance to delete a subscription instance.
   * 
   * @param request - ReleasePrePaidInstanceRequest
   * @returns ReleasePrePaidInstanceResponse
   */
  async releasePrePaidInstance(request: $_model.ReleasePrePaidInstanceRequest): Promise<$_model.ReleasePrePaidInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.releasePrePaidInstanceWithOptions(request, runtime);
  }

  /**
   * Removes backend servers.
   * 
   * @param tmpReq - RemoveBackendServersRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RemoveBackendServersResponse
   */
  async removeBackendServersWithOptions(tmpReq: $_model.RemoveBackendServersRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RemoveBackendServersResponse> {
    tmpReq.validate();
    let request = new $_model.RemoveBackendServersShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.backendServers)) {
      request.backendServersShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.backendServers, "BackendServers", "json");
    }

    let query = { };
    if (!$dara.isNull(request.backendServersShrink)) {
      query["BackendServers"] = request.backendServersShrink;
    }

    if (!$dara.isNull(request.loadBalancerId)) {
      query["LoadBalancerId"] = request.loadBalancerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RemoveBackendServers",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RemoveBackendServersResponse>(await this.callApi(params, req, runtime), new $_model.RemoveBackendServersResponse({}));
  }

  /**
   * Removes backend servers.
   * 
   * @param request - RemoveBackendServersRequest
   * @returns RemoveBackendServersResponse
   */
  async removeBackendServers(request: $_model.RemoveBackendServersRequest): Promise<$_model.RemoveBackendServersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.removeBackendServersWithOptions(request, runtime);
  }

  /**
   * Unmounts an SDG from compute instances.
   * 
   * @param tmpReq - RemoveInstanceSDGRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RemoveInstanceSDGResponse
   */
  async removeInstanceSDGWithOptions(tmpReq: $_model.RemoveInstanceSDGRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RemoveInstanceSDGResponse> {
    tmpReq.validate();
    let request = new $_model.RemoveInstanceSDGShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.instanceIds)) {
      request.instanceIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.instanceIds, "InstanceIds", "json");
    }

    let query = { };
    if (!$dara.isNull(request.instanceIdsShrink)) {
      query["InstanceIds"] = request.instanceIdsShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RemoveInstanceSDG",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RemoveInstanceSDGResponse>(await this.callApi(params, req, runtime), new $_model.RemoveInstanceSDGResponse({}));
  }

  /**
   * Unmounts an SDG from compute instances.
   * 
   * @param request - RemoveInstanceSDGRequest
   * @returns RemoveInstanceSDGResponse
   */
  async removeInstanceSDG(request: $_model.RemoveInstanceSDGRequest): Promise<$_model.RemoveInstanceSDGResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.removeInstanceSDGWithOptions(request, runtime);
  }

  /**
   * Removes instances from a public network.
   * 
   * @param request - RemovePublicIpsFromEpnInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RemovePublicIpsFromEpnInstanceResponse
   */
  async removePublicIpsFromEpnInstanceWithOptions(request: $_model.RemovePublicIpsFromEpnInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RemovePublicIpsFromEpnInstanceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.EPNInstanceId)) {
      query["EPNInstanceId"] = request.EPNInstanceId;
    }

    if (!$dara.isNull(request.instanceInfos)) {
      query["InstanceInfos"] = request.instanceInfos;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RemovePublicIpsFromEpnInstance",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RemovePublicIpsFromEpnInstanceResponse>(await this.callApi(params, req, runtime), new $_model.RemovePublicIpsFromEpnInstanceResponse({}));
  }

  /**
   * Removes instances from a public network.
   * 
   * @param request - RemovePublicIpsFromEpnInstanceRequest
   * @returns RemovePublicIpsFromEpnInstanceResponse
   */
  async removePublicIpsFromEpnInstance(request: $_model.RemovePublicIpsFromEpnInstanceRequest): Promise<$_model.RemovePublicIpsFromEpnInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.removePublicIpsFromEpnInstanceWithOptions(request, runtime);
  }

  /**
   * Removes a deployed SDG and restores local storage.
   * 
   * @param tmpReq - RemoveSDGRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RemoveSDGResponse
   */
  async removeSDGWithOptions(tmpReq: $_model.RemoveSDGRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RemoveSDGResponse> {
    tmpReq.validate();
    let request = new $_model.RemoveSDGShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.instanceIds)) {
      request.instanceIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.instanceIds, "InstanceIds", "json");
    }

    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RemoveSDG",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RemoveSDGResponse>(await this.callApi(params, req, runtime), new $_model.RemoveSDGResponse({}));
  }

  /**
   * Removes a deployed SDG and restores local storage.
   * 
   * @param request - RemoveSDGRequest
   * @returns RemoveSDGResponse
   */
  async removeSDG(request: $_model.RemoveSDGRequest): Promise<$_model.RemoveSDGResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.removeSDGWithOptions(request, runtime);
  }

  /**
   * Removes all versions of SDGs and restores local disk mounting.
   * 
   * @param tmpReq - RemoveSDGsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RemoveSDGsResponse
   */
  async removeSDGsWithOptions(tmpReq: $_model.RemoveSDGsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RemoveSDGsResponse> {
    tmpReq.validate();
    let request = new $_model.RemoveSDGsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.instanceIds)) {
      request.instanceIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.instanceIds, "InstanceIds", "json");
    }

    if (!$dara.isNull(tmpReq.sdgIds)) {
      request.sdgIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.sdgIds, "SdgIds", "json");
    }

    let query = { };
    if (!$dara.isNull(request.instanceIdsShrink)) {
      query["InstanceIds"] = request.instanceIdsShrink;
    }

    if (!$dara.isNull(request.sdgIdsShrink)) {
      query["SdgIds"] = request.sdgIdsShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RemoveSDGs",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RemoveSDGsResponse>(await this.callApi(params, req, runtime), new $_model.RemoveSDGsResponse({}));
  }

  /**
   * Removes all versions of SDGs and restores local disk mounting.
   * 
   * @param request - RemoveSDGsRequest
   * @returns RemoveSDGsResponse
   */
  async removeSDGs(request: $_model.RemoveSDGsRequest): Promise<$_model.RemoveSDGsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.removeSDGsWithOptions(request, runtime);
  }

  /**
   * Removes networking information from an Edge Private Network (EPN) instance. This operation applies only to internal networks.
   * 
   * @param request - RemoveVSwitchesFromEpnInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RemoveVSwitchesFromEpnInstanceResponse
   */
  async removeVSwitchesFromEpnInstanceWithOptions(request: $_model.RemoveVSwitchesFromEpnInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RemoveVSwitchesFromEpnInstanceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.EPNInstanceId)) {
      query["EPNInstanceId"] = request.EPNInstanceId;
    }

    if (!$dara.isNull(request.vSwitchesInfo)) {
      query["VSwitchesInfo"] = request.vSwitchesInfo;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RemoveVSwitchesFromEpnInstance",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RemoveVSwitchesFromEpnInstanceResponse>(await this.callApi(params, req, runtime), new $_model.RemoveVSwitchesFromEpnInstanceResponse({}));
  }

  /**
   * Removes networking information from an Edge Private Network (EPN) instance. This operation applies only to internal networks.
   * 
   * @param request - RemoveVSwitchesFromEpnInstanceRequest
   * @returns RemoveVSwitchesFromEpnInstanceResponse
   */
  async removeVSwitchesFromEpnInstance(request: $_model.RemoveVSwitchesFromEpnInstanceRequest): Promise<$_model.RemoveVSwitchesFromEpnInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.removeVSwitchesFromEpnInstanceWithOptions(request, runtime);
  }

  /**
   * Renews a subscription AIC instance.
   * 
   * @remarks
   * Renews a subscription AIC server instance. The instance State must be success. You can call DescribeARMServerInstances to query the instance status. Instances in intermediate states such as creating cannot be renewed.
   * 
   * @param request - RenewARMServerInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RenewARMServerInstanceResponse
   */
  async renewARMServerInstanceWithOptions(request: $_model.RenewARMServerInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RenewARMServerInstanceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.autoRenew)) {
      query["AutoRenew"] = request.autoRenew;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.period)) {
      query["Period"] = request.period;
    }

    if (!$dara.isNull(request.periodUnit)) {
      query["PeriodUnit"] = request.periodUnit;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RenewARMServerInstance",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RenewARMServerInstanceResponse>(await this.callApi(params, req, runtime), new $_model.RenewARMServerInstanceResponse({}));
  }

  /**
   * Renews a subscription AIC instance.
   * 
   * @remarks
   * Renews a subscription AIC server instance. The instance State must be success. You can call DescribeARMServerInstances to query the instance status. Instances in intermediate states such as creating cannot be renewed.
   * 
   * @param request - RenewARMServerInstanceRequest
   * @returns RenewARMServerInstanceResponse
   */
  async renewARMServerInstance(request: $_model.RenewARMServerInstanceRequest): Promise<$_model.RenewARMServerInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.renewARMServerInstanceWithOptions(request, runtime);
  }

  /**
   * Renews a subscription instance.
   * 
   * @param request - RenewInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RenewInstanceResponse
   */
  async renewInstanceWithOptions(request: $_model.RenewInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RenewInstanceResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RenewInstance",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RenewInstanceResponse>(await this.callApi(params, req, runtime), new $_model.RenewInstanceResponse({}));
  }

  /**
   * Renews a subscription instance.
   * 
   * @param request - RenewInstanceRequest
   * @returns RenewInstanceResponse
   */
  async renewInstance(request: $_model.RenewInstanceRequest): Promise<$_model.RenewInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.renewInstanceWithOptions(request, runtime);
  }

  /**
   * Calls the RescaleApplication operation to asynchronously scale resources in or out and complete container deployment or release operations.
   * 
   * @param request - RescaleApplicationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RescaleApplicationResponse
   */
  async rescaleApplicationWithOptions(request: $_model.RescaleApplicationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RescaleApplicationResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appId)) {
      query["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.rescaleLevel)) {
      query["RescaleLevel"] = request.rescaleLevel;
    }

    if (!$dara.isNull(request.rescaleType)) {
      query["RescaleType"] = request.rescaleType;
    }

    if (!$dara.isNull(request.resourceSelector)) {
      query["ResourceSelector"] = request.resourceSelector;
    }

    if (!$dara.isNull(request.timeout)) {
      query["Timeout"] = request.timeout;
    }

    if (!$dara.isNull(request.toAppVersion)) {
      query["ToAppVersion"] = request.toAppVersion;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RescaleApplication",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RescaleApplicationResponse>(await this.callApi(params, req, runtime), new $_model.RescaleApplicationResponse({}));
  }

  /**
   * Calls the RescaleApplication operation to asynchronously scale resources in or out and complete container deployment or release operations.
   * 
   * @param request - RescaleApplicationRequest
   * @returns RescaleApplicationResponse
   */
  async rescaleApplication(request: $_model.RescaleApplicationRequest): Promise<$_model.RescaleApplicationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.rescaleApplicationWithOptions(request, runtime);
  }

  /**
   * Rescales bare metal devices.
   * 
   * @param request - RescaleDeviceServiceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RescaleDeviceServiceResponse
   */
  async rescaleDeviceServiceWithOptions(request: $_model.RescaleDeviceServiceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RescaleDeviceServiceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appId)) {
      query["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.imageId)) {
      query["ImageId"] = request.imageId;
    }

    if (!$dara.isNull(request.ipType)) {
      query["IpType"] = request.ipType;
    }

    if (!$dara.isNull(request.rescaleLevel)) {
      query["RescaleLevel"] = request.rescaleLevel;
    }

    if (!$dara.isNull(request.rescaleType)) {
      query["RescaleType"] = request.rescaleType;
    }

    if (!$dara.isNull(request.resourceSpec)) {
      query["ResourceSpec"] = request.resourceSpec;
    }

    if (!$dara.isNull(request.serviceId)) {
      query["ServiceId"] = request.serviceId;
    }

    if (!$dara.isNull(request.timeout)) {
      query["Timeout"] = request.timeout;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.resourceInfo)) {
      body["ResourceInfo"] = request.resourceInfo;
    }

    if (!$dara.isNull(request.resourceSelector)) {
      body["ResourceSelector"] = request.resourceSelector;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "RescaleDeviceService",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RescaleDeviceServiceResponse>(await this.callApi(params, req, runtime), new $_model.RescaleDeviceServiceResponse({}));
  }

  /**
   * Rescales bare metal devices.
   * 
   * @param request - RescaleDeviceServiceRequest
   * @returns RescaleDeviceServiceResponse
   */
  async rescaleDeviceService(request: $_model.RescaleDeviceServiceRequest): Promise<$_model.RescaleDeviceServiceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.rescaleDeviceServiceWithOptions(request, runtime);
  }

  /**
   * Resets an AIC instance.
   * 
   * @param request - ResetAICInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ResetAICInstanceResponse
   */
  async resetAICInstanceWithOptions(request: $_model.ResetAICInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ResetAICInstanceResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ResetAICInstance",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ResetAICInstanceResponse>(await this.callApi(params, req, runtime), new $_model.ResetAICInstanceResponse({}));
  }

  /**
   * Resets an AIC instance.
   * 
   * @param request - ResetAICInstanceRequest
   * @returns ResetAICInstanceResponse
   */
  async resetAICInstance(request: $_model.ResetAICInstanceRequest): Promise<$_model.ResetAICInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.resetAICInstanceWithOptions(request, runtime);
  }

  /**
   * Rolls back a disk by using a snapshot.
   * 
   * @remarks
   * When you call this operation, take note of the following items:
   * - The disk must be in the In Use (In_Use) or Unattached (Available) state.
   * - The instance to which the disk is attached must be in the Stopped (Stopped) state. You can call the [StopInstance](~~StopInstance~~) operation to stop an instance.
   * - The specified snapshot must be created from the disk specified by the DiskId parameter.
   * - If the response contains `{"OperationLocks": {"LockReason" : "security"}}` when you query information about an ENS instance by calling the [DescribeInstances](~~DescribeInstances~~) operation, the instance is locked for security reasons and no operations are allowed on the instance.
   * 
   * @param request - ResetDiskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ResetDiskResponse
   */
  async resetDiskWithOptions(request: $_model.ResetDiskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ResetDiskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.diskId)) {
      query["DiskId"] = request.diskId;
    }

    if (!$dara.isNull(request.snapshotId)) {
      query["SnapshotId"] = request.snapshotId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ResetDisk",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ResetDiskResponse>(await this.callApi(params, req, runtime), new $_model.ResetDiskResponse({}));
  }

  /**
   * Rolls back a disk by using a snapshot.
   * 
   * @remarks
   * When you call this operation, take note of the following items:
   * - The disk must be in the In Use (In_Use) or Unattached (Available) state.
   * - The instance to which the disk is attached must be in the Stopped (Stopped) state. You can call the [StopInstance](~~StopInstance~~) operation to stop an instance.
   * - The specified snapshot must be created from the disk specified by the DiskId parameter.
   * - If the response contains `{"OperationLocks": {"LockReason" : "security"}}` when you query information about an ENS instance by calling the [DescribeInstances](~~DescribeInstances~~) operation, the instance is locked for security reasons and no operations are allowed on the instance.
   * 
   * @param request - ResetDiskRequest
   * @returns ResetDiskResponse
   */
  async resetDisk(request: $_model.ResetDiskRequest): Promise<$_model.ResetDiskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.resetDiskWithOptions(request, runtime);
  }

  /**
   * Invokes the ResizeDisk operation to resize a separately purchased pay-as-you-go cloud disk instance.
   * 
   * @param request - ResizeDiskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ResizeDiskResponse
   */
  async resizeDiskWithOptions(request: $_model.ResizeDiskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ResizeDiskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.diskId)) {
      query["DiskId"] = request.diskId;
    }

    if (!$dara.isNull(request.newSize)) {
      query["NewSize"] = request.newSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ResizeDisk",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ResizeDiskResponse>(await this.callApi(params, req, runtime), new $_model.ResizeDiskResponse({}));
  }

  /**
   * Invokes the ResizeDisk operation to resize a separately purchased pay-as-you-go cloud disk instance.
   * 
   * @param request - ResizeDiskRequest
   * @returns ResizeDiskResponse
   */
  async resizeDisk(request: $_model.ResizeDiskRequest): Promise<$_model.ResizeDiskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.resizeDiskWithOptions(request, runtime);
  }

  /**
   * Revokes an inbound rule of a security group to remove the inbound access permission settings.
   * 
   * @remarks
   * - In security group API documentation, the traffic initiator is referred to as the source (Source), and the data transmission receiver is referred to as the destination (Dest).
   * - Any one of the following sets of parameters can identify an inbound security group rule. Specifying only a single parameter cannot identify a security group rule.
   * - Revoke permission settings for a specified IP address range: IpProtocol, PortRange, Policy, SourceCidrIp.
   * 
   * @param request - RevokeSecurityGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RevokeSecurityGroupResponse
   */
  async revokeSecurityGroupWithOptions(request: $_model.RevokeSecurityGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RevokeSecurityGroupResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ipProtocol)) {
      query["IpProtocol"] = request.ipProtocol;
    }

    if (!$dara.isNull(request.policy)) {
      query["Policy"] = request.policy;
    }

    if (!$dara.isNull(request.portRange)) {
      query["PortRange"] = request.portRange;
    }

    if (!$dara.isNull(request.priority)) {
      query["Priority"] = request.priority;
    }

    if (!$dara.isNull(request.securityGroupId)) {
      query["SecurityGroupId"] = request.securityGroupId;
    }

    if (!$dara.isNull(request.sourceCidrIp)) {
      query["SourceCidrIp"] = request.sourceCidrIp;
    }

    if (!$dara.isNull(request.sourcePortRange)) {
      query["SourcePortRange"] = request.sourcePortRange;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RevokeSecurityGroup",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RevokeSecurityGroupResponse>(await this.callApi(params, req, runtime), new $_model.RevokeSecurityGroupResponse({}));
  }

  /**
   * Revokes an inbound rule of a security group to remove the inbound access permission settings.
   * 
   * @remarks
   * - In security group API documentation, the traffic initiator is referred to as the source (Source), and the data transmission receiver is referred to as the destination (Dest).
   * - Any one of the following sets of parameters can identify an inbound security group rule. Specifying only a single parameter cannot identify a security group rule.
   * - Revoke permission settings for a specified IP address range: IpProtocol, PortRange, Policy, SourceCidrIp.
   * 
   * @param request - RevokeSecurityGroupRequest
   * @returns RevokeSecurityGroupResponse
   */
  async revokeSecurityGroup(request: $_model.RevokeSecurityGroupRequest): Promise<$_model.RevokeSecurityGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.revokeSecurityGroupWithOptions(request, runtime);
  }

  /**
   * Calls RevokeSecurityGroupEgress to delete an outbound security group rule and revoke outbound access permissions of the security group.
   * 
   * @remarks
   * > In the API documentation for security groups, the end that initiates traffic is referred to as the source, and the end that receives data is referred to as the destination (Dest).
   * 
   * @param request - RevokeSecurityGroupEgressRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RevokeSecurityGroupEgressResponse
   */
  async revokeSecurityGroupEgressWithOptions(request: $_model.RevokeSecurityGroupEgressRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RevokeSecurityGroupEgressResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.destCidrIp)) {
      query["DestCidrIp"] = request.destCidrIp;
    }

    if (!$dara.isNull(request.ipProtocol)) {
      query["IpProtocol"] = request.ipProtocol;
    }

    if (!$dara.isNull(request.policy)) {
      query["Policy"] = request.policy;
    }

    if (!$dara.isNull(request.portRange)) {
      query["PortRange"] = request.portRange;
    }

    if (!$dara.isNull(request.priority)) {
      query["Priority"] = request.priority;
    }

    if (!$dara.isNull(request.securityGroupId)) {
      query["SecurityGroupId"] = request.securityGroupId;
    }

    if (!$dara.isNull(request.sourcePortRange)) {
      query["SourcePortRange"] = request.sourcePortRange;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RevokeSecurityGroupEgress",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RevokeSecurityGroupEgressResponse>(await this.callApi(params, req, runtime), new $_model.RevokeSecurityGroupEgressResponse({}));
  }

  /**
   * Calls RevokeSecurityGroupEgress to delete an outbound security group rule and revoke outbound access permissions of the security group.
   * 
   * @remarks
   * > In the API documentation for security groups, the end that initiates traffic is referred to as the source, and the end that receives data is referred to as the destination (Dest).
   * 
   * @param request - RevokeSecurityGroupEgressRequest
   * @returns RevokeSecurityGroupEgressResponse
   */
  async revokeSecurityGroupEgress(request: $_model.RevokeSecurityGroupEgressRequest): Promise<$_model.RevokeSecurityGroupEgressResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.revokeSecurityGroupEgressWithOptions(request, runtime);
  }

  /**
   * Rolls back the container version of edge resources for an application to a historical version.
   * 
   * @param request - RollbackApplicationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RollbackApplicationResponse
   */
  async rollbackApplicationWithOptions(request: $_model.RollbackApplicationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RollbackApplicationResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appId)) {
      query["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.fromAppVersion)) {
      query["FromAppVersion"] = request.fromAppVersion;
    }

    if (!$dara.isNull(request.timeout)) {
      query["Timeout"] = request.timeout;
    }

    if (!$dara.isNull(request.toAppVersion)) {
      query["ToAppVersion"] = request.toAppVersion;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RollbackApplication",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RollbackApplicationResponse>(await this.callApi(params, req, runtime), new $_model.RollbackApplicationResponse({}));
  }

  /**
   * Rolls back the container version of edge resources for an application to a historical version.
   * 
   * @param request - RollbackApplicationRequest
   * @returns RollbackApplicationResponse
   */
  async rollbackApplication(request: $_model.RollbackApplicationRequest): Promise<$_model.RollbackApplicationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.rollbackApplicationWithOptions(request, runtime);
  }

  /**
   * Creates pay-as-you-go or subscription ENS compute instances.
   * 
   * @param tmpReq - RunInstancesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RunInstancesResponse
   */
  async runInstancesWithOptions(tmpReq: $_model.RunInstancesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RunInstancesResponse> {
    tmpReq.validate();
    let request = new $_model.RunInstancesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.dataDisk)) {
      request.dataDiskShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.dataDisk, "DataDisk", "json");
    }

    if (!$dara.isNull(tmpReq.systemDisk)) {
      request.systemDiskShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.systemDisk, "SystemDisk", "json");
    }

    if (!$dara.isNull(tmpReq.vpdVSwitchIds)) {
      request.vpdVSwitchIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.vpdVSwitchIds, "VpdVSwitchIds", "json");
    }

    let query = { };
    if (!$dara.isNull(request.amount)) {
      query["Amount"] = request.amount;
    }

    if (!$dara.isNull(request.autoInstallCloudAssistant)) {
      query["AutoInstallCloudAssistant"] = request.autoInstallCloudAssistant;
    }

    if (!$dara.isNull(request.autoInstallSAS)) {
      query["AutoInstallSAS"] = request.autoInstallSAS;
    }

    if (!$dara.isNull(request.autoReleaseTime)) {
      query["AutoReleaseTime"] = request.autoReleaseTime;
    }

    if (!$dara.isNull(request.autoRenew)) {
      query["AutoRenew"] = request.autoRenew;
    }

    if (!$dara.isNull(request.autoUseCoupon)) {
      query["AutoUseCoupon"] = request.autoUseCoupon;
    }

    if (!$dara.isNull(request.billingCycle)) {
      query["BillingCycle"] = request.billingCycle;
    }

    if (!$dara.isNull(request.carrier)) {
      query["Carrier"] = request.carrier;
    }

    if (!$dara.isNull(request.cloudAssistantRegion)) {
      query["CloudAssistantRegion"] = request.cloudAssistantRegion;
    }

    if (!$dara.isNull(request.dataDiskShrink)) {
      query["DataDisk"] = request.dataDiskShrink;
    }

    if (!$dara.isNull(request.deletionProtection)) {
      query["DeletionProtection"] = request.deletionProtection;
    }

    if (!$dara.isNull(request.deploymentSetId)) {
      query["DeploymentSetId"] = request.deploymentSetId;
    }

    if (!$dara.isNull(request.ensRegionId)) {
      query["EnsRegionId"] = request.ensRegionId;
    }

    if (!$dara.isNull(request.hostName)) {
      query["HostName"] = request.hostName;
    }

    if (!$dara.isNull(request.imageId)) {
      query["ImageId"] = request.imageId;
    }

    if (!$dara.isNull(request.instanceChargeStrategy)) {
      query["InstanceChargeStrategy"] = request.instanceChargeStrategy;
    }

    if (!$dara.isNull(request.instanceChargeType)) {
      query["InstanceChargeType"] = request.instanceChargeType;
    }

    if (!$dara.isNull(request.instanceName)) {
      query["InstanceName"] = request.instanceName;
    }

    if (!$dara.isNull(request.instanceType)) {
      query["InstanceType"] = request.instanceType;
    }

    if (!$dara.isNull(request.internetChargeType)) {
      query["InternetChargeType"] = request.internetChargeType;
    }

    if (!$dara.isNull(request.internetMaxBandwidthOut)) {
      query["InternetMaxBandwidthOut"] = request.internetMaxBandwidthOut;
    }

    if (!$dara.isNull(request.ipType)) {
      query["IpType"] = request.ipType;
    }

    if (!$dara.isNull(request.ipv6AddressCount)) {
      query["Ipv6AddressCount"] = request.ipv6AddressCount;
    }

    if (!$dara.isNull(request.keyPairName)) {
      query["KeyPairName"] = request.keyPairName;
    }

    if (!$dara.isNull(request.launchTemplateId)) {
      query["LaunchTemplateId"] = request.launchTemplateId;
    }

    if (!$dara.isNull(request.launchTemplateName)) {
      query["LaunchTemplateName"] = request.launchTemplateName;
    }

    if (!$dara.isNull(request.launchTemplateVersion)) {
      query["LaunchTemplateVersion"] = request.launchTemplateVersion;
    }

    if (!$dara.isNull(request.netDistrictCode)) {
      query["NetDistrictCode"] = request.netDistrictCode;
    }

    if (!$dara.isNull(request.netWorkId)) {
      query["NetWorkId"] = request.netWorkId;
    }

    if (!$dara.isNull(request.password)) {
      query["Password"] = request.password;
    }

    if (!$dara.isNull(request.passwordInherit)) {
      query["PasswordInherit"] = request.passwordInherit;
    }

    if (!$dara.isNull(request.period)) {
      query["Period"] = request.period;
    }

    if (!$dara.isNull(request.periodUnit)) {
      query["PeriodUnit"] = request.periodUnit;
    }

    if (!$dara.isNull(request.privateIpAddress)) {
      query["PrivateIpAddress"] = request.privateIpAddress;
    }

    if (!$dara.isNull(request.publicIpIdentification)) {
      query["PublicIpIdentification"] = request.publicIpIdentification;
    }

    if (!$dara.isNull(request.scheduleAreaLevel)) {
      query["ScheduleAreaLevel"] = request.scheduleAreaLevel;
    }

    if (!$dara.isNull(request.schedulingPriceStrategy)) {
      query["SchedulingPriceStrategy"] = request.schedulingPriceStrategy;
    }

    if (!$dara.isNull(request.schedulingStrategy)) {
      query["SchedulingStrategy"] = request.schedulingStrategy;
    }

    if (!$dara.isNull(request.securityId)) {
      query["SecurityId"] = request.securityId;
    }

    if (!$dara.isNull(request.spotDuration)) {
      query["SpotDuration"] = request.spotDuration;
    }

    if (!$dara.isNull(request.spotStrategy)) {
      query["SpotStrategy"] = request.spotStrategy;
    }

    if (!$dara.isNull(request.systemDiskShrink)) {
      query["SystemDisk"] = request.systemDiskShrink;
    }

    if (!$dara.isNull(request.tag)) {
      query["Tag"] = request.tag;
    }

    if (!$dara.isNull(request.uniqueSuffix)) {
      query["UniqueSuffix"] = request.uniqueSuffix;
    }

    if (!$dara.isNull(request.userData)) {
      query["UserData"] = request.userData;
    }

    if (!$dara.isNull(request.vSwitchId)) {
      query["VSwitchId"] = request.vSwitchId;
    }

    if (!$dara.isNull(request.vpdId)) {
      query["VpdId"] = request.vpdId;
    }

    if (!$dara.isNull(request.vpdVSwitchIdsShrink)) {
      query["VpdVSwitchIds"] = request.vpdVSwitchIdsShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RunInstances",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RunInstancesResponse>(await this.callApi(params, req, runtime), new $_model.RunInstancesResponse({}));
  }

  /**
   * Creates pay-as-you-go or subscription ENS compute instances.
   * 
   * @param request - RunInstancesRequest
   * @returns RunInstancesResponse
   */
  async runInstances(request: $_model.RunInstancesRequest): Promise<$_model.RunInstancesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.runInstancesWithOptions(request, runtime);
  }

  /**
   * Optimally schedules idle resources (instances or container pods) for a terminal device based on the customer ID and IP address, and initializes the virtual device environment.
   * 
   * @param request - RunServiceScheduleRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RunServiceScheduleResponse
   */
  async runServiceScheduleWithOptions(request: $_model.RunServiceScheduleRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RunServiceScheduleResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appId)) {
      query["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.clientIp)) {
      query["ClientIp"] = request.clientIp;
    }

    if (!$dara.isNull(request.directorys)) {
      query["Directorys"] = request.directorys;
    }

    if (!$dara.isNull(request.podConfigName)) {
      query["PodConfigName"] = request.podConfigName;
    }

    if (!$dara.isNull(request.preLockedTimeout)) {
      query["PreLockedTimeout"] = request.preLockedTimeout;
    }

    if (!$dara.isNull(request.scheduleStrategy)) {
      query["ScheduleStrategy"] = request.scheduleStrategy;
    }

    if (!$dara.isNull(request.serviceAction)) {
      query["ServiceAction"] = request.serviceAction;
    }

    if (!$dara.isNull(request.serviceCommands)) {
      query["ServiceCommands"] = request.serviceCommands;
    }

    if (!$dara.isNull(request.uuid)) {
      query["Uuid"] = request.uuid;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RunServiceSchedule",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RunServiceScheduleResponse>(await this.callApi(params, req, runtime), new $_model.RunServiceScheduleResponse({}));
  }

  /**
   * Optimally schedules idle resources (instances or container pods) for a terminal device based on the customer ID and IP address, and initializes the virtual device environment.
   * 
   * @param request - RunServiceScheduleRequest
   * @returns RunServiceScheduleResponse
   */
  async runServiceSchedule(request: $_model.RunServiceScheduleRequest): Promise<$_model.RunServiceScheduleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.runServiceScheduleWithOptions(request, runtime);
  }

  /**
   * Saves the cloud disk of a specified device as an SDG.
   * 
   * @remarks
   * Saves an SDG. You cannot save an SDG that is in the failed state. Before calling this operation, call DescribeSDGs to check the current status.
   * 
   * @param request - SaveSDGRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SaveSDGResponse
   */
  async saveSDGWithOptions(request: $_model.SaveSDGRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SaveSDGResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SaveSDG",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SaveSDGResponse>(await this.callApi(params, req, runtime), new $_model.SaveSDGResponse({}));
  }

  /**
   * Saves the cloud disk of a specified device as an SDG.
   * 
   * @remarks
   * Saves an SDG. You cannot save an SDG that is in the failed state. Before calling this operation, call DescribeSDGs to check the current status.
   * 
   * @param request - SaveSDGRequest
   * @returns SaveSDGResponse
   */
  async saveSDG(request: $_model.SaveSDGRequest): Promise<$_model.SaveSDGResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.saveSDGWithOptions(request, runtime);
  }

  /**
   * Scales out a node pool to ensure that the number of nodes is sufficient to support your workloads. The Count parameter must be greater than the current number of nodes in the node pool. If the node pool contains nodes that failed to scale out, you must call the DeleteClusterNodes operation to delete the failed nodes before you scale out the node pool. A scale-out task typically takes 5 to 10 minutes. If the task takes more than 1 hour, the scale-out fails. In this case, contact technical support.
   * 
   * @remarks
   * - Rate limit per user: 10 calls per second.
   * - Scaling out a node pool is an asynchronous operation. After you call the operation, you must wait 5 to 10 minutes for the task to complete.
   * 
   * @param tmpReq - ScaleClusterNodePoolRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ScaleClusterNodePoolResponse
   */
  async scaleClusterNodePoolWithOptions(tmpReq: $_model.ScaleClusterNodePoolRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ScaleClusterNodePoolResponse> {
    tmpReq.validate();
    let request = new $_model.ScaleClusterNodePoolShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "Body", "json");
    }

    let query = { };
    if (!$dara.isNull(request.bodyShrink)) {
      query["Body"] = request.bodyShrink;
    }

    if (!$dara.isNull(request.clusterId)) {
      query["ClusterId"] = request.clusterId;
    }

    if (!$dara.isNull(request.nodepoolId)) {
      query["NodepoolId"] = request.nodepoolId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ScaleClusterNodePool",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ScaleClusterNodePoolResponse>(await this.callApi(params, req, runtime), new $_model.ScaleClusterNodePoolResponse({}));
  }

  /**
   * Scales out a node pool to ensure that the number of nodes is sufficient to support your workloads. The Count parameter must be greater than the current number of nodes in the node pool. If the node pool contains nodes that failed to scale out, you must call the DeleteClusterNodes operation to delete the failed nodes before you scale out the node pool. A scale-out task typically takes 5 to 10 minutes. If the task takes more than 1 hour, the scale-out fails. In this case, contact technical support.
   * 
   * @remarks
   * - Rate limit per user: 10 calls per second.
   * - Scaling out a node pool is an asynchronous operation. After you call the operation, you must wait 5 to 10 minutes for the task to complete.
   * 
   * @param request - ScaleClusterNodePoolRequest
   * @returns ScaleClusterNodePoolResponse
   */
  async scaleClusterNodePool(request: $_model.ScaleClusterNodePoolRequest): Promise<$_model.ScaleClusterNodePoolResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.scaleClusterNodePoolWithOptions(request, runtime);
  }

  /**
   * Sets the weights of backend servers by calling SetBackendServers.
   * 
   * @param tmpReq - SetBackendServersRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SetBackendServersResponse
   */
  async setBackendServersWithOptions(tmpReq: $_model.SetBackendServersRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SetBackendServersResponse> {
    tmpReq.validate();
    let request = new $_model.SetBackendServersShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.backendServers)) {
      request.backendServersShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.backendServers, "BackendServers", "json");
    }

    let query = { };
    if (!$dara.isNull(request.backendServersShrink)) {
      query["BackendServers"] = request.backendServersShrink;
    }

    if (!$dara.isNull(request.loadBalancerId)) {
      query["LoadBalancerId"] = request.loadBalancerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SetBackendServers",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SetBackendServersResponse>(await this.callApi(params, req, runtime), new $_model.SetBackendServersResponse({}));
  }

  /**
   * Sets the weights of backend servers by calling SetBackendServers.
   * 
   * @param request - SetBackendServersRequest
   * @returns SetBackendServersResponse
   */
  async setBackendServers(request: $_model.SetBackendServersRequest): Promise<$_model.SetBackendServersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.setBackendServersWithOptions(request, runtime);
  }

  /**
   * Modifies the configuration of an HTTP listener.
   * 
   * @remarks
   * - API call frequency: 100 calls per second.
   * - Per-user call frequency: 10 calls per second.
   * 
   * @param tmpReq - SetLoadBalancerHTTPListenerAttributeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SetLoadBalancerHTTPListenerAttributeResponse
   */
  async setLoadBalancerHTTPListenerAttributeWithOptions(tmpReq: $_model.SetLoadBalancerHTTPListenerAttributeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SetLoadBalancerHTTPListenerAttributeResponse> {
    tmpReq.validate();
    let request = new $_model.SetLoadBalancerHTTPListenerAttributeShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.aclIds)) {
      request.aclIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.aclIds, "AclIds", "json");
    }

    let query = { };
    if (!$dara.isNull(request.aclIdsShrink)) {
      query["AclIds"] = request.aclIdsShrink;
    }

    if (!$dara.isNull(request.aclStatus)) {
      query["AclStatus"] = request.aclStatus;
    }

    if (!$dara.isNull(request.aclType)) {
      query["AclType"] = request.aclType;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.healthCheck)) {
      query["HealthCheck"] = request.healthCheck;
    }

    if (!$dara.isNull(request.healthCheckConnectPort)) {
      query["HealthCheckConnectPort"] = request.healthCheckConnectPort;
    }

    if (!$dara.isNull(request.healthCheckDomain)) {
      query["HealthCheckDomain"] = request.healthCheckDomain;
    }

    if (!$dara.isNull(request.healthCheckHttpCode)) {
      query["HealthCheckHttpCode"] = request.healthCheckHttpCode;
    }

    if (!$dara.isNull(request.healthCheckInterval)) {
      query["HealthCheckInterval"] = request.healthCheckInterval;
    }

    if (!$dara.isNull(request.healthCheckMethod)) {
      query["HealthCheckMethod"] = request.healthCheckMethod;
    }

    if (!$dara.isNull(request.healthCheckTimeout)) {
      query["HealthCheckTimeout"] = request.healthCheckTimeout;
    }

    if (!$dara.isNull(request.healthCheckURI)) {
      query["HealthCheckURI"] = request.healthCheckURI;
    }

    if (!$dara.isNull(request.healthyThreshold)) {
      query["HealthyThreshold"] = request.healthyThreshold;
    }

    if (!$dara.isNull(request.idleTimeout)) {
      query["IdleTimeout"] = request.idleTimeout;
    }

    if (!$dara.isNull(request.listenerPort)) {
      query["ListenerPort"] = request.listenerPort;
    }

    if (!$dara.isNull(request.loadBalancerId)) {
      query["LoadBalancerId"] = request.loadBalancerId;
    }

    if (!$dara.isNull(request.requestTimeout)) {
      query["RequestTimeout"] = request.requestTimeout;
    }

    if (!$dara.isNull(request.scheduler)) {
      query["Scheduler"] = request.scheduler;
    }

    if (!$dara.isNull(request.unhealthyThreshold)) {
      query["UnhealthyThreshold"] = request.unhealthyThreshold;
    }

    if (!$dara.isNull(request.XForwardedFor)) {
      query["XForwardedFor"] = request.XForwardedFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SetLoadBalancerHTTPListenerAttribute",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SetLoadBalancerHTTPListenerAttributeResponse>(await this.callApi(params, req, runtime), new $_model.SetLoadBalancerHTTPListenerAttributeResponse({}));
  }

  /**
   * Modifies the configuration of an HTTP listener.
   * 
   * @remarks
   * - API call frequency: 100 calls per second.
   * - Per-user call frequency: 10 calls per second.
   * 
   * @param request - SetLoadBalancerHTTPListenerAttributeRequest
   * @returns SetLoadBalancerHTTPListenerAttributeResponse
   */
  async setLoadBalancerHTTPListenerAttribute(request: $_model.SetLoadBalancerHTTPListenerAttributeRequest): Promise<$_model.SetLoadBalancerHTTPListenerAttributeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.setLoadBalancerHTTPListenerAttributeWithOptions(request, runtime);
  }

  /**
   * Modifies the configurations of an HTTPS listener.
   * 
   * @remarks
   * - API rate limit: 100 calls per second.
   * - Rate limit per user: 10 calls per second.
   * 
   * @param tmpReq - SetLoadBalancerHTTPSListenerAttributeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SetLoadBalancerHTTPSListenerAttributeResponse
   */
  async setLoadBalancerHTTPSListenerAttributeWithOptions(tmpReq: $_model.SetLoadBalancerHTTPSListenerAttributeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SetLoadBalancerHTTPSListenerAttributeResponse> {
    tmpReq.validate();
    let request = new $_model.SetLoadBalancerHTTPSListenerAttributeShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.aclIds)) {
      request.aclIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.aclIds, "AclIds", "json");
    }

    let query = { };
    if (!$dara.isNull(request.aclIdsShrink)) {
      query["AclIds"] = request.aclIdsShrink;
    }

    if (!$dara.isNull(request.aclStatus)) {
      query["AclStatus"] = request.aclStatus;
    }

    if (!$dara.isNull(request.aclType)) {
      query["AclType"] = request.aclType;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.healthCheck)) {
      query["HealthCheck"] = request.healthCheck;
    }

    if (!$dara.isNull(request.healthCheckConnectPort)) {
      query["HealthCheckConnectPort"] = request.healthCheckConnectPort;
    }

    if (!$dara.isNull(request.healthCheckDomain)) {
      query["HealthCheckDomain"] = request.healthCheckDomain;
    }

    if (!$dara.isNull(request.healthCheckHttpCode)) {
      query["HealthCheckHttpCode"] = request.healthCheckHttpCode;
    }

    if (!$dara.isNull(request.healthCheckInterval)) {
      query["HealthCheckInterval"] = request.healthCheckInterval;
    }

    if (!$dara.isNull(request.healthCheckMethod)) {
      query["HealthCheckMethod"] = request.healthCheckMethod;
    }

    if (!$dara.isNull(request.healthCheckTimeout)) {
      query["HealthCheckTimeout"] = request.healthCheckTimeout;
    }

    if (!$dara.isNull(request.healthCheckURI)) {
      query["HealthCheckURI"] = request.healthCheckURI;
    }

    if (!$dara.isNull(request.healthyThreshold)) {
      query["HealthyThreshold"] = request.healthyThreshold;
    }

    if (!$dara.isNull(request.idleTimeout)) {
      query["IdleTimeout"] = request.idleTimeout;
    }

    if (!$dara.isNull(request.listenerPort)) {
      query["ListenerPort"] = request.listenerPort;
    }

    if (!$dara.isNull(request.loadBalancerId)) {
      query["LoadBalancerId"] = request.loadBalancerId;
    }

    if (!$dara.isNull(request.requestTimeout)) {
      query["RequestTimeout"] = request.requestTimeout;
    }

    if (!$dara.isNull(request.scheduler)) {
      query["Scheduler"] = request.scheduler;
    }

    if (!$dara.isNull(request.serverCertificateId)) {
      query["ServerCertificateId"] = request.serverCertificateId;
    }

    if (!$dara.isNull(request.unhealthyThreshold)) {
      query["UnhealthyThreshold"] = request.unhealthyThreshold;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SetLoadBalancerHTTPSListenerAttribute",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SetLoadBalancerHTTPSListenerAttributeResponse>(await this.callApi(params, req, runtime), new $_model.SetLoadBalancerHTTPSListenerAttributeResponse({}));
  }

  /**
   * Modifies the configurations of an HTTPS listener.
   * 
   * @remarks
   * - API rate limit: 100 calls per second.
   * - Rate limit per user: 10 calls per second.
   * 
   * @param request - SetLoadBalancerHTTPSListenerAttributeRequest
   * @returns SetLoadBalancerHTTPSListenerAttributeResponse
   */
  async setLoadBalancerHTTPSListenerAttribute(request: $_model.SetLoadBalancerHTTPSListenerAttributeRequest): Promise<$_model.SetLoadBalancerHTTPSListenerAttributeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.setLoadBalancerHTTPSListenerAttributeWithOptions(request, runtime);
  }

  /**
   * Invokes SetLoadBalancerStatus to modify the instance status of a load balancing instance.
   * 
   * @remarks
   * - API call rate: 100 calls per second.
   * - Call rate per user: 10 calls per second.
   * 
   * @param request - SetLoadBalancerStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SetLoadBalancerStatusResponse
   */
  async setLoadBalancerStatusWithOptions(request: $_model.SetLoadBalancerStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SetLoadBalancerStatusResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.loadBalancerId)) {
      query["LoadBalancerId"] = request.loadBalancerId;
    }

    if (!$dara.isNull(request.loadBalancerStatus)) {
      query["LoadBalancerStatus"] = request.loadBalancerStatus;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SetLoadBalancerStatus",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SetLoadBalancerStatusResponse>(await this.callApi(params, req, runtime), new $_model.SetLoadBalancerStatusResponse({}));
  }

  /**
   * Invokes SetLoadBalancerStatus to modify the instance status of a load balancing instance.
   * 
   * @remarks
   * - API call rate: 100 calls per second.
   * - Call rate per user: 10 calls per second.
   * 
   * @param request - SetLoadBalancerStatusRequest
   * @returns SetLoadBalancerStatusResponse
   */
  async setLoadBalancerStatus(request: $_model.SetLoadBalancerStatusRequest): Promise<$_model.SetLoadBalancerStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.setLoadBalancerStatusWithOptions(request, runtime);
  }

  /**
   * Modifies the configurations of a TCP listener.
   * 
   * @remarks
   * - API rate limit: 100 calls per second.
   * - Rate limit per user: 10 calls per second.
   * 
   * @param tmpReq - SetLoadBalancerTCPListenerAttributeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SetLoadBalancerTCPListenerAttributeResponse
   */
  async setLoadBalancerTCPListenerAttributeWithOptions(tmpReq: $_model.SetLoadBalancerTCPListenerAttributeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SetLoadBalancerTCPListenerAttributeResponse> {
    tmpReq.validate();
    let request = new $_model.SetLoadBalancerTCPListenerAttributeShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.aclIds)) {
      request.aclIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.aclIds, "AclIds", "json");
    }

    let query = { };
    if (!$dara.isNull(request.aclIdsShrink)) {
      query["AclIds"] = request.aclIdsShrink;
    }

    if (!$dara.isNull(request.aclStatus)) {
      query["AclStatus"] = request.aclStatus;
    }

    if (!$dara.isNull(request.aclType)) {
      query["AclType"] = request.aclType;
    }

    if (!$dara.isNull(request.backendServerPort)) {
      query["BackendServerPort"] = request.backendServerPort;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.eipTransmit)) {
      query["EipTransmit"] = request.eipTransmit;
    }

    if (!$dara.isNull(request.establishedTimeout)) {
      query["EstablishedTimeout"] = request.establishedTimeout;
    }

    if (!$dara.isNull(request.healthCheckConnectPort)) {
      query["HealthCheckConnectPort"] = request.healthCheckConnectPort;
    }

    if (!$dara.isNull(request.healthCheckConnectTimeout)) {
      query["HealthCheckConnectTimeout"] = request.healthCheckConnectTimeout;
    }

    if (!$dara.isNull(request.healthCheckDomain)) {
      query["HealthCheckDomain"] = request.healthCheckDomain;
    }

    if (!$dara.isNull(request.healthCheckHttpCode)) {
      query["HealthCheckHttpCode"] = request.healthCheckHttpCode;
    }

    if (!$dara.isNull(request.healthCheckInterval)) {
      query["HealthCheckInterval"] = request.healthCheckInterval;
    }

    if (!$dara.isNull(request.healthCheckType)) {
      query["HealthCheckType"] = request.healthCheckType;
    }

    if (!$dara.isNull(request.healthCheckURI)) {
      query["HealthCheckURI"] = request.healthCheckURI;
    }

    if (!$dara.isNull(request.healthyThreshold)) {
      query["HealthyThreshold"] = request.healthyThreshold;
    }

    if (!$dara.isNull(request.listenerPort)) {
      query["ListenerPort"] = request.listenerPort;
    }

    if (!$dara.isNull(request.loadBalancerId)) {
      query["LoadBalancerId"] = request.loadBalancerId;
    }

    if (!$dara.isNull(request.persistenceTimeout)) {
      query["PersistenceTimeout"] = request.persistenceTimeout;
    }

    if (!$dara.isNull(request.scheduler)) {
      query["Scheduler"] = request.scheduler;
    }

    if (!$dara.isNull(request.unhealthyThreshold)) {
      query["UnhealthyThreshold"] = request.unhealthyThreshold;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SetLoadBalancerTCPListenerAttribute",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SetLoadBalancerTCPListenerAttributeResponse>(await this.callApi(params, req, runtime), new $_model.SetLoadBalancerTCPListenerAttributeResponse({}));
  }

  /**
   * Modifies the configurations of a TCP listener.
   * 
   * @remarks
   * - API rate limit: 100 calls per second.
   * - Rate limit per user: 10 calls per second.
   * 
   * @param request - SetLoadBalancerTCPListenerAttributeRequest
   * @returns SetLoadBalancerTCPListenerAttributeResponse
   */
  async setLoadBalancerTCPListenerAttribute(request: $_model.SetLoadBalancerTCPListenerAttributeRequest): Promise<$_model.SetLoadBalancerTCPListenerAttributeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.setLoadBalancerTCPListenerAttributeWithOptions(request, runtime);
  }

  /**
   * Modifies the configuration of a UDP listener.
   * 
   * @remarks
   * - API call rate: 100 calls per second.
   * - Call rate per user: 10 calls per second.
   * 
   * @param tmpReq - SetLoadBalancerUDPListenerAttributeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SetLoadBalancerUDPListenerAttributeResponse
   */
  async setLoadBalancerUDPListenerAttributeWithOptions(tmpReq: $_model.SetLoadBalancerUDPListenerAttributeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SetLoadBalancerUDPListenerAttributeResponse> {
    tmpReq.validate();
    let request = new $_model.SetLoadBalancerUDPListenerAttributeShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.aclIds)) {
      request.aclIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.aclIds, "AclIds", "json");
    }

    let query = { };
    if (!$dara.isNull(request.aclIdsShrink)) {
      query["AclIds"] = request.aclIdsShrink;
    }

    if (!$dara.isNull(request.aclStatus)) {
      query["AclStatus"] = request.aclStatus;
    }

    if (!$dara.isNull(request.aclType)) {
      query["AclType"] = request.aclType;
    }

    if (!$dara.isNull(request.backendServerPort)) {
      query["BackendServerPort"] = request.backendServerPort;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.eipTransmit)) {
      query["EipTransmit"] = request.eipTransmit;
    }

    if (!$dara.isNull(request.establishedTimeout)) {
      query["EstablishedTimeout"] = request.establishedTimeout;
    }

    if (!$dara.isNull(request.healthCheckConnectPort)) {
      query["HealthCheckConnectPort"] = request.healthCheckConnectPort;
    }

    if (!$dara.isNull(request.healthCheckConnectTimeout)) {
      query["HealthCheckConnectTimeout"] = request.healthCheckConnectTimeout;
    }

    if (!$dara.isNull(request.healthCheckExp)) {
      query["HealthCheckExp"] = request.healthCheckExp;
    }

    if (!$dara.isNull(request.healthCheckInterval)) {
      query["HealthCheckInterval"] = request.healthCheckInterval;
    }

    if (!$dara.isNull(request.healthCheckReq)) {
      query["HealthCheckReq"] = request.healthCheckReq;
    }

    if (!$dara.isNull(request.healthyThreshold)) {
      query["HealthyThreshold"] = request.healthyThreshold;
    }

    if (!$dara.isNull(request.listenerPort)) {
      query["ListenerPort"] = request.listenerPort;
    }

    if (!$dara.isNull(request.loadBalancerId)) {
      query["LoadBalancerId"] = request.loadBalancerId;
    }

    if (!$dara.isNull(request.scheduler)) {
      query["Scheduler"] = request.scheduler;
    }

    if (!$dara.isNull(request.unhealthyThreshold)) {
      query["UnhealthyThreshold"] = request.unhealthyThreshold;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SetLoadBalancerUDPListenerAttribute",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SetLoadBalancerUDPListenerAttributeResponse>(await this.callApi(params, req, runtime), new $_model.SetLoadBalancerUDPListenerAttributeResponse({}));
  }

  /**
   * Modifies the configuration of a UDP listener.
   * 
   * @remarks
   * - API call rate: 100 calls per second.
   * - Call rate per user: 10 calls per second.
   * 
   * @param request - SetLoadBalancerUDPListenerAttributeRequest
   * @returns SetLoadBalancerUDPListenerAttributeResponse
   */
  async setLoadBalancerUDPListenerAttribute(request: $_model.SetLoadBalancerUDPListenerAttributeRequest): Promise<$_model.SetLoadBalancerUDPListenerAttributeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.setLoadBalancerUDPListenerAttributeWithOptions(request, runtime);
  }

  /**
   * Shares a specified AIC image with other users.
   * 
   * @param tmpReq - ShareAICImageRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ShareAICImageResponse
   */
  async shareAICImageWithOptions(tmpReq: $_model.ShareAICImageRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ShareAICImageResponse> {
    tmpReq.validate();
    let request = new $_model.ShareAICImageShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.users)) {
      request.usersShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.users, "Users", "json");
    }

    let query = { };
    if (!$dara.isNull(request.imageId)) {
      query["ImageId"] = request.imageId;
    }

    if (!$dara.isNull(request.usersShrink)) {
      query["Users"] = request.usersShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ShareAICImage",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ShareAICImageResponse>(await this.callApi(params, req, runtime), new $_model.ShareAICImageResponse({}));
  }

  /**
   * Shares a specified AIC image with other users.
   * 
   * @param request - ShareAICImageRequest
   * @returns ShareAICImageResponse
   */
  async shareAICImage(request: $_model.ShareAICImageRequest): Promise<$_model.ShareAICImageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.shareAICImageWithOptions(request, runtime);
  }

  /**
   * Starts an edge-to-edge communication instance.
   * 
   * @param request - StartEpnInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns StartEpnInstanceResponse
   */
  async startEpnInstanceWithOptions(request: $_model.StartEpnInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.StartEpnInstanceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.EPNInstanceId)) {
      query["EPNInstanceId"] = request.EPNInstanceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "StartEpnInstance",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.StartEpnInstanceResponse>(await this.callApi(params, req, runtime), new $_model.StartEpnInstanceResponse({}));
  }

  /**
   * Starts an edge-to-edge communication instance.
   * 
   * @param request - StartEpnInstanceRequest
   * @returns StartEpnInstanceResponse
   */
  async startEpnInstance(request: $_model.StartEpnInstanceRequest): Promise<$_model.StartEpnInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.startEpnInstanceWithOptions(request, runtime);
  }

  /**
   * Starts an instance.
   * 
   * @remarks
   * - You can call the operation only when the instance is in the Stopped state.
   * - If the operation is successful, the status of the instance becomes Starting.
   * 
   * @param request - StartInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns StartInstanceResponse
   */
  async startInstanceWithOptions(request: $_model.StartInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.StartInstanceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "StartInstance",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.StartInstanceResponse>(await this.callApi(params, req, runtime), new $_model.StartInstanceResponse({}));
  }

  /**
   * Starts an instance.
   * 
   * @remarks
   * - You can call the operation only when the instance is in the Stopped state.
   * - If the operation is successful, the status of the instance becomes Starting.
   * 
   * @param request - StartInstanceRequest
   * @returns StartInstanceResponse
   */
  async startInstance(request: $_model.StartInstanceRequest): Promise<$_model.StartInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.startInstanceWithOptions(request, runtime);
  }

  /**
   * 选择批量实例进行启动操作
   * 
   * @param tmpReq - StartInstancesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns StartInstancesResponse
   */
  async startInstancesWithOptions(tmpReq: $_model.StartInstancesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.StartInstancesResponse> {
    tmpReq.validate();
    let request = new $_model.StartInstancesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.instanceIds)) {
      request.instanceIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.instanceIds, "InstanceIds", "simple");
    }

    let query = { };
    if (!$dara.isNull(request.instanceIdsShrink)) {
      query["InstanceIds"] = request.instanceIdsShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "StartInstances",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.StartInstancesResponse>(await this.callApi(params, req, runtime), new $_model.StartInstancesResponse({}));
  }

  /**
   * 选择批量实例进行启动操作
   * 
   * @param request - StartInstancesRequest
   * @returns StartInstancesResponse
   */
  async startInstances(request: $_model.StartInstancesRequest): Promise<$_model.StartInstancesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.startInstancesWithOptions(request, runtime);
  }

  /**
   * Enables a listener.
   * 
   * @remarks
   * - up to 100 times per second per account.
   * - up to 10 times per second per user.
   * 
   * @param request - StartLoadBalancerListenerRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns StartLoadBalancerListenerResponse
   */
  async startLoadBalancerListenerWithOptions(request: $_model.StartLoadBalancerListenerRequest, runtime: $dara.RuntimeOptions): Promise<$_model.StartLoadBalancerListenerResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.listenerPort)) {
      query["ListenerPort"] = request.listenerPort;
    }

    if (!$dara.isNull(request.listenerProtocol)) {
      query["ListenerProtocol"] = request.listenerProtocol;
    }

    if (!$dara.isNull(request.loadBalancerId)) {
      query["LoadBalancerId"] = request.loadBalancerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "StartLoadBalancerListener",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.StartLoadBalancerListenerResponse>(await this.callApi(params, req, runtime), new $_model.StartLoadBalancerListenerResponse({}));
  }

  /**
   * Enables a listener.
   * 
   * @remarks
   * - up to 100 times per second per account.
   * - up to 10 times per second per user.
   * 
   * @param request - StartLoadBalancerListenerRequest
   * @returns StartLoadBalancerListenerResponse
   */
  async startLoadBalancerListener(request: $_model.StartLoadBalancerListenerRequest): Promise<$_model.StartLoadBalancerListenerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.startLoadBalancerListenerWithOptions(request, runtime);
  }

  /**
   * Starts the disabled EIP in an SNAT rule.
   * 
   * @param request - StartSnatIpForSnatEntryRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns StartSnatIpForSnatEntryResponse
   */
  async startSnatIpForSnatEntryWithOptions(request: $_model.StartSnatIpForSnatEntryRequest, runtime: $dara.RuntimeOptions): Promise<$_model.StartSnatIpForSnatEntryResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.snatEntryId)) {
      query["SnatEntryId"] = request.snatEntryId;
    }

    if (!$dara.isNull(request.snatIp)) {
      query["SnatIp"] = request.snatIp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "StartSnatIpForSnatEntry",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.StartSnatIpForSnatEntryResponse>(await this.callApi(params, req, runtime), new $_model.StartSnatIpForSnatEntryResponse({}));
  }

  /**
   * Starts the disabled EIP in an SNAT rule.
   * 
   * @param request - StartSnatIpForSnatEntryRequest
   * @returns StartSnatIpForSnatEntryResponse
   */
  async startSnatIpForSnatEntry(request: $_model.StartSnatIpForSnatEntryRequest): Promise<$_model.StartSnatIpForSnatEntryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.startSnatIpForSnatEntryWithOptions(request, runtime);
  }

  /**
   * Stops an Edge-to-Edge communication instance.
   * 
   * @param request - StopEpnInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns StopEpnInstanceResponse
   */
  async stopEpnInstanceWithOptions(request: $_model.StopEpnInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.StopEpnInstanceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.EPNInstanceId)) {
      query["EPNInstanceId"] = request.EPNInstanceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "StopEpnInstance",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.StopEpnInstanceResponse>(await this.callApi(params, req, runtime), new $_model.StopEpnInstanceResponse({}));
  }

  /**
   * Stops an Edge-to-Edge communication instance.
   * 
   * @param request - StopEpnInstanceRequest
   * @returns StopEpnInstanceResponse
   */
  async stopEpnInstance(request: $_model.StopEpnInstanceRequest): Promise<$_model.StopEpnInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.stopEpnInstanceWithOptions(request, runtime);
  }

  /**
   * Stops an instance.
   * 
   * @remarks
   * - to stop instances that are only in the Running state.
   * - If the call is successful, the state of the instance becomes Stopping.
   * - Once the instance is stopped, the state of the instance becomes Stopped.
   * - Force stop is supported, which is equivalent to power-off. Data that is not written to disks on the instance may be lost.
   * 
   * @param request - StopInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns StopInstanceResponse
   */
  async stopInstanceWithOptions(request: $_model.StopInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.StopInstanceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.forceStop)) {
      query["ForceStop"] = request.forceStop;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "StopInstance",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.StopInstanceResponse>(await this.callApi(params, req, runtime), new $_model.StopInstanceResponse({}));
  }

  /**
   * Stops an instance.
   * 
   * @remarks
   * - to stop instances that are only in the Running state.
   * - If the call is successful, the state of the instance becomes Stopping.
   * - Once the instance is stopped, the state of the instance becomes Stopped.
   * - Force stop is supported, which is equivalent to power-off. Data that is not written to disks on the instance may be lost.
   * 
   * @param request - StopInstanceRequest
   * @returns StopInstanceResponse
   */
  async stopInstance(request: $_model.StopInstanceRequest): Promise<$_model.StopInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.stopInstanceWithOptions(request, runtime);
  }

  /**
   * 选择批量实例进行停止操作
   * 
   * @param tmpReq - StopInstancesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns StopInstancesResponse
   */
  async stopInstancesWithOptions(tmpReq: $_model.StopInstancesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.StopInstancesResponse> {
    tmpReq.validate();
    let request = new $_model.StopInstancesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.instanceIds)) {
      request.instanceIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.instanceIds, "InstanceIds", "simple");
    }

    let query = { };
    if (!$dara.isNull(request.instanceIdsShrink)) {
      query["InstanceIds"] = request.instanceIdsShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "StopInstances",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.StopInstancesResponse>(await this.callApi(params, req, runtime), new $_model.StopInstancesResponse({}));
  }

  /**
   * 选择批量实例进行停止操作
   * 
   * @param request - StopInstancesRequest
   * @returns StopInstancesResponse
   */
  async stopInstances(request: $_model.StopInstancesRequest): Promise<$_model.StopInstancesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.stopInstancesWithOptions(request, runtime);
  }

  /**
   * Disables a listener.
   * 
   * @remarks
   * - up to 100 times per second per account.
   * - up to 10 times per second per user.
   * 
   * @param request - StopLoadBalancerListenerRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns StopLoadBalancerListenerResponse
   */
  async stopLoadBalancerListenerWithOptions(request: $_model.StopLoadBalancerListenerRequest, runtime: $dara.RuntimeOptions): Promise<$_model.StopLoadBalancerListenerResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.listenerPort)) {
      query["ListenerPort"] = request.listenerPort;
    }

    if (!$dara.isNull(request.listenerProtocol)) {
      query["ListenerProtocol"] = request.listenerProtocol;
    }

    if (!$dara.isNull(request.loadBalancerId)) {
      query["LoadBalancerId"] = request.loadBalancerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "StopLoadBalancerListener",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.StopLoadBalancerListenerResponse>(await this.callApi(params, req, runtime), new $_model.StopLoadBalancerListenerResponse({}));
  }

  /**
   * Disables a listener.
   * 
   * @remarks
   * - up to 100 times per second per account.
   * - up to 10 times per second per user.
   * 
   * @param request - StopLoadBalancerListenerRequest
   * @returns StopLoadBalancerListenerResponse
   */
  async stopLoadBalancerListener(request: $_model.StopLoadBalancerListenerRequest): Promise<$_model.StopLoadBalancerListenerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.stopLoadBalancerListenerWithOptions(request, runtime);
  }

  /**
   * Invokes StopSnatIpForSnatEntry to disable the SnatIp running in an SNAT rule.
   * 
   * @param request - StopSnatIpForSnatEntryRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns StopSnatIpForSnatEntryResponse
   */
  async stopSnatIpForSnatEntryWithOptions(request: $_model.StopSnatIpForSnatEntryRequest, runtime: $dara.RuntimeOptions): Promise<$_model.StopSnatIpForSnatEntryResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.snatEntryId)) {
      query["SnatEntryId"] = request.snatEntryId;
    }

    if (!$dara.isNull(request.snatIp)) {
      query["SnatIp"] = request.snatIp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "StopSnatIpForSnatEntry",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.StopSnatIpForSnatEntryResponse>(await this.callApi(params, req, runtime), new $_model.StopSnatIpForSnatEntryResponse({}));
  }

  /**
   * Invokes StopSnatIpForSnatEntry to disable the SnatIp running in an SNAT rule.
   * 
   * @param request - StopSnatIpForSnatEntryRequest
   * @returns StopSnatIpForSnatEntryResponse
   */
  async stopSnatIpForSnatEntry(request: $_model.StopSnatIpForSnatEntryRequest): Promise<$_model.StopSnatIpForSnatEntryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.stopSnatIpForSnatEntryWithOptions(request, runtime);
  }

  /**
   * Creates and adds tags to specific Edge Node Service (ENS) resources.
   * 
   * @remarks
   * Before you add tags to a resource, Alibaba Cloud checks the number of existing tags on the resource. If the number exceeds the upper limit, an error message is returned. Only instance resources, such as virtual machines and bare machines, are supported.
   * 
   * @param request - TagResourcesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns TagResourcesResponse
   */
  async tagResourcesWithOptions(request: $_model.TagResourcesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.TagResourcesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.resourceId)) {
      query["ResourceId"] = request.resourceId;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["ResourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.tag)) {
      query["Tag"] = request.tag;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "TagResources",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.TagResourcesResponse>(await this.callApi(params, req, runtime), new $_model.TagResourcesResponse({}));
  }

  /**
   * Creates and adds tags to specific Edge Node Service (ENS) resources.
   * 
   * @remarks
   * Before you add tags to a resource, Alibaba Cloud checks the number of existing tags on the resource. If the number exceeds the upper limit, an error message is returned. Only instance resources, such as virtual machines and bare machines, are supported.
   * 
   * @param request - TagResourcesRequest
   * @returns TagResourcesResponse
   */
  async tagResources(request: $_model.TagResourcesRequest): Promise<$_model.TagResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.tagResourcesWithOptions(request, runtime);
  }

  /**
   * Disassociates an elastic IP address (EIP) from the cloud resource to which it is bound.
   * 
   * @param request - UnAssociateEnsEipAddressRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UnAssociateEnsEipAddressResponse
   */
  async unAssociateEnsEipAddressWithOptions(request: $_model.UnAssociateEnsEipAddressRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UnAssociateEnsEipAddressResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.allocationId)) {
      query["AllocationId"] = request.allocationId;
    }

    if (!$dara.isNull(request.force)) {
      query["Force"] = request.force;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UnAssociateEnsEipAddress",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UnAssociateEnsEipAddressResponse>(await this.callApi(params, req, runtime), new $_model.UnAssociateEnsEipAddressResponse({}));
  }

  /**
   * Disassociates an elastic IP address (EIP) from the cloud resource to which it is bound.
   * 
   * @param request - UnAssociateEnsEipAddressRequest
   * @returns UnAssociateEnsEipAddressResponse
   */
  async unAssociateEnsEipAddress(request: $_model.UnAssociateEnsEipAddressRequest): Promise<$_model.UnAssociateEnsEipAddressResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.unAssociateEnsEipAddressWithOptions(request, runtime);
  }

  /**
   * Uninstalls specified add-ons from a cluster.
   * 
   * @remarks
   * Uninstalls add-ons from an ECK cluster. The target cluster must be in the running state. You can call DescribeClustersV1 to query the cluster state and wait until the cluster initialization is complete before you call this operation.
   * 
   * @param tmpReq - UnInstallClusterAddonsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UnInstallClusterAddonsResponse
   */
  async unInstallClusterAddonsWithOptions(tmpReq: $_model.UnInstallClusterAddonsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UnInstallClusterAddonsResponse> {
    tmpReq.validate();
    let request = new $_model.UnInstallClusterAddonsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.addons)) {
      request.addonsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.addons, "Addons", "json");
    }

    let query = { };
    if (!$dara.isNull(request.addonsShrink)) {
      query["Addons"] = request.addonsShrink;
    }

    if (!$dara.isNull(request.clusterId)) {
      query["ClusterId"] = request.clusterId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UnInstallClusterAddons",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UnInstallClusterAddonsResponse>(await this.callApi(params, req, runtime), new $_model.UnInstallClusterAddonsResponse({}));
  }

  /**
   * Uninstalls specified add-ons from a cluster.
   * 
   * @remarks
   * Uninstalls add-ons from an ECK cluster. The target cluster must be in the running state. You can call DescribeClustersV1 to query the cluster state and wait until the cluster initialization is complete before you call this operation.
   * 
   * @param request - UnInstallClusterAddonsRequest
   * @returns UnInstallClusterAddonsResponse
   */
  async unInstallClusterAddons(request: $_model.UnInstallClusterAddonsRequest): Promise<$_model.UnInstallClusterAddonsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.unInstallClusterAddonsWithOptions(request, runtime);
  }

  /**
   * Unassigns one or more secondary private IP addresses from an elastic network interface (ENI).
   * 
   * @param request - UnassignPrivateIpAddressesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UnassignPrivateIpAddressesResponse
   */
  async unassignPrivateIpAddressesWithOptions(request: $_model.UnassignPrivateIpAddressesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UnassignPrivateIpAddressesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.networkInterfaceId)) {
      query["NetworkInterfaceId"] = request.networkInterfaceId;
    }

    if (!$dara.isNull(request.privateIpAddress)) {
      query["PrivateIpAddress"] = request.privateIpAddress;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UnassignPrivateIpAddresses",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UnassignPrivateIpAddressesResponse>(await this.callApi(params, req, runtime), new $_model.UnassignPrivateIpAddressesResponse({}));
  }

  /**
   * Unassigns one or more secondary private IP addresses from an elastic network interface (ENI).
   * 
   * @param request - UnassignPrivateIpAddressesRequest
   * @returns UnassignPrivateIpAddressesResponse
   */
  async unassignPrivateIpAddresses(request: $_model.UnassignPrivateIpAddressesRequest): Promise<$_model.UnassignPrivateIpAddressesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.unassignPrivateIpAddressesWithOptions(request, runtime);
  }

  /**
   * Disassociates a HaVip from an ENS instance or a network interface controller (NIC).
   * 
   * @param request - UnassociateHaVipRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UnassociateHaVipResponse
   */
  async unassociateHaVipWithOptions(request: $_model.UnassociateHaVipRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UnassociateHaVipResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.haVipId)) {
      query["HaVipId"] = request.haVipId;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UnassociateHaVip",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UnassociateHaVipResponse>(await this.callApi(params, req, runtime), new $_model.UnassociateHaVipResponse({}));
  }

  /**
   * Disassociates a HaVip from an ENS instance or a network interface controller (NIC).
   * 
   * @param request - UnassociateHaVipRequest
   * @returns UnassociateHaVipResponse
   */
  async unassociateHaVip(request: $_model.UnassociateHaVipRequest): Promise<$_model.UnassociateHaVipResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.unassociateHaVipWithOptions(request, runtime);
  }

  /**
   * Invokes the UnassociateNetworkAcl operation to disassociate a network ACL from a network, which reverses the attach of the network ACL.
   * 
   * @param request - UnassociateNetworkAclRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UnassociateNetworkAclResponse
   */
  async unassociateNetworkAclWithOptions(request: $_model.UnassociateNetworkAclRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UnassociateNetworkAclResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.networkAclId)) {
      query["NetworkAclId"] = request.networkAclId;
    }

    if (!$dara.isNull(request.resource)) {
      query["Resource"] = request.resource;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UnassociateNetworkAcl",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UnassociateNetworkAclResponse>(await this.callApi(params, req, runtime), new $_model.UnassociateNetworkAclResponse({}));
  }

  /**
   * Invokes the UnassociateNetworkAcl operation to disassociate a network ACL from a network, which reverses the attach of the network ACL.
   * 
   * @param request - UnassociateNetworkAclRequest
   * @returns UnassociateNetworkAclResponse
   */
  async unassociateNetworkAcl(request: $_model.UnassociateNetworkAclRequest): Promise<$_model.UnassociateNetworkAclResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.unassociateNetworkAclWithOptions(request, runtime);
  }

  /**
   * Deletes a secondary CIDR block from a network.
   * 
   * @remarks
   * Before deleting a secondary CIDR block from a network, delete the vSwitches created in the secondary CIDR block.
   * 
   * @param request - UnassociateNetworkCidrBlockRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UnassociateNetworkCidrBlockResponse
   */
  async unassociateNetworkCidrBlockWithOptions(request: $_model.UnassociateNetworkCidrBlockRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UnassociateNetworkCidrBlockResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ipv6CidrBlock)) {
      query["Ipv6CidrBlock"] = request.ipv6CidrBlock;
    }

    if (!$dara.isNull(request.networkId)) {
      query["NetworkId"] = request.networkId;
    }

    if (!$dara.isNull(request.secondaryCidrBlock)) {
      query["SecondaryCidrBlock"] = request.secondaryCidrBlock;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UnassociateNetworkCidrBlock",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UnassociateNetworkCidrBlockResponse>(await this.callApi(params, req, runtime), new $_model.UnassociateNetworkCidrBlockResponse({}));
  }

  /**
   * Deletes a secondary CIDR block from a network.
   * 
   * @remarks
   * Before deleting a secondary CIDR block from a network, delete the vSwitches created in the secondary CIDR block.
   * 
   * @param request - UnassociateNetworkCidrBlockRequest
   * @returns UnassociateNetworkCidrBlockResponse
   */
  async unassociateNetworkCidrBlock(request: $_model.UnassociateNetworkCidrBlockRequest): Promise<$_model.UnassociateNetworkCidrBlockResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.unassociateNetworkCidrBlockWithOptions(request, runtime);
  }

  /**
   * Deletes preloaded data.
   * 
   * @param tmpReq - UnloadRegionSDGRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UnloadRegionSDGResponse
   */
  async unloadRegionSDGWithOptions(tmpReq: $_model.UnloadRegionSDGRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UnloadRegionSDGResponse> {
    tmpReq.validate();
    let request = new $_model.UnloadRegionSDGShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.destinationRegionIds)) {
      request.destinationRegionIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.destinationRegionIds, "DestinationRegionIds", "json");
    }

    if (!$dara.isNull(tmpReq.namespaces)) {
      request.namespacesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.namespaces, "Namespaces", "json");
    }

    let query = { };
    if (!$dara.isNull(request.destinationRegionIdsShrink)) {
      query["DestinationRegionIds"] = request.destinationRegionIdsShrink;
    }

    if (!$dara.isNull(request.namespacesShrink)) {
      query["Namespaces"] = request.namespacesShrink;
    }

    if (!$dara.isNull(request.SDGId)) {
      query["SDGId"] = request.SDGId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UnloadRegionSDG",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UnloadRegionSDGResponse>(await this.callApi(params, req, runtime), new $_model.UnloadRegionSDGResponse({}));
  }

  /**
   * Deletes preloaded data.
   * 
   * @param request - UnloadRegionSDGRequest
   * @returns UnloadRegionSDGResponse
   */
  async unloadRegionSDG(request: $_model.UnloadRegionSDGRequest): Promise<$_model.UnloadRegionSDGResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.unloadRegionSDGWithOptions(request, runtime);
  }

  /**
   * Unmounts an SDG from the corresponding instance and restores it to the attached state.
   * 
   * @param tmpReq - UnmountInstanceSDGRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UnmountInstanceSDGResponse
   */
  async unmountInstanceSDGWithOptions(tmpReq: $_model.UnmountInstanceSDGRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UnmountInstanceSDGResponse> {
    tmpReq.validate();
    let request = new $_model.UnmountInstanceSDGShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.instanceIds)) {
      request.instanceIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.instanceIds, "InstanceIds", "json");
    }

    let query = { };
    if (!$dara.isNull(request.instanceIdsShrink)) {
      query["InstanceIds"] = request.instanceIdsShrink;
    }

    if (!$dara.isNull(request.SDGId)) {
      query["SDGId"] = request.SDGId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UnmountInstanceSDG",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UnmountInstanceSDGResponse>(await this.callApi(params, req, runtime), new $_model.UnmountInstanceSDGResponse({}));
  }

  /**
   * Unmounts an SDG from the corresponding instance and restores it to the attached state.
   * 
   * @param request - UnmountInstanceSDGRequest
   * @returns UnmountInstanceSDGResponse
   */
  async unmountInstanceSDG(request: $_model.UnmountInstanceSDGRequest): Promise<$_model.UnmountInstanceSDGResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.unmountInstanceSDGWithOptions(request, runtime);
  }

  /**
   * Removes tags from resources.
   * 
   * @param request - UntagResourcesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UntagResourcesResponse
   */
  async untagResourcesWithOptions(request: $_model.UntagResourcesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UntagResourcesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.all)) {
      query["All"] = request.all;
    }

    if (!$dara.isNull(request.resourceId)) {
      query["ResourceId"] = request.resourceId;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["ResourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.tagKey)) {
      query["TagKey"] = request.tagKey;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UntagResources",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UntagResourcesResponse>(await this.callApi(params, req, runtime), new $_model.UntagResourcesResponse({}));
  }

  /**
   * Removes tags from resources.
   * 
   * @param request - UntagResourcesRequest
   * @returns UntagResourcesResponse
   */
  async untagResources(request: $_model.UntagResourcesRequest): Promise<$_model.UntagResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.untagResourcesWithOptions(request, runtime);
  }

  /**
   * Updates the cluster certificate.
   * 
   * @remarks
   * - Rate limit per user: 10 calls per second.
   * - Updating a cluster certificate is an asynchronous operation. After the API call returns, wait 5 to 10 minutes for the cluster certificate to be updated and the control components to restart. During this process, you can call the DescribeClustersV1 operation to query the update status of the cluster certificate. After the cluster certificate is updated, you can call the DescribeClusterUserKubeconfig operation to obtain the cluster certificate.
   * 
   * @param request - UpdateClusterCertificateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateClusterCertificateResponse
   */
  async updateClusterCertificateWithOptions(request: $_model.UpdateClusterCertificateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateClusterCertificateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clusterId)) {
      query["ClusterId"] = request.clusterId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateClusterCertificate",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateClusterCertificateResponse>(await this.callApi(params, req, runtime), new $_model.UpdateClusterCertificateResponse({}));
  }

  /**
   * Updates the cluster certificate.
   * 
   * @remarks
   * - Rate limit per user: 10 calls per second.
   * - Updating a cluster certificate is an asynchronous operation. After the API call returns, wait 5 to 10 minutes for the cluster certificate to be updated and the control components to restart. During this process, you can call the DescribeClustersV1 operation to query the update status of the cluster certificate. After the cluster certificate is updated, you can call the DescribeClusterUserKubeconfig operation to obtain the cluster certificate.
   * 
   * @param request - UpdateClusterCertificateRequest
   * @returns UpdateClusterCertificateResponse
   */
  async updateClusterCertificate(request: $_model.UpdateClusterCertificateRequest): Promise<$_model.UpdateClusterCertificateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateClusterCertificateWithOptions(request, runtime);
  }

  /**
   * 修改售卖约束
   * 
   * @param tmpReq - UpdateEnsSaleControlRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateEnsSaleControlResponse
   */
  async updateEnsSaleControlWithOptions(tmpReq: $_model.UpdateEnsSaleControlRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateEnsSaleControlResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateEnsSaleControlShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.saleControls)) {
      request.saleControlsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.saleControls, "SaleControls", "json");
    }

    let query = { };
    if (!$dara.isNull(request.aliUidAccount)) {
      query["AliUidAccount"] = request.aliUidAccount;
    }

    if (!$dara.isNull(request.commodityCode)) {
      query["CommodityCode"] = request.commodityCode;
    }

    if (!$dara.isNull(request.customAccount)) {
      query["CustomAccount"] = request.customAccount;
    }

    if (!$dara.isNull(request.saleControlsShrink)) {
      query["SaleControls"] = request.saleControlsShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateEnsSaleControl",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateEnsSaleControlResponse>(await this.callApi(params, req, runtime), new $_model.UpdateEnsSaleControlResponse({}));
  }

  /**
   * 修改售卖约束
   * 
   * @param request - UpdateEnsSaleControlRequest
   * @returns UpdateEnsSaleControlResponse
   */
  async updateEnsSaleControl(request: $_model.UpdateEnsSaleControlRequest): Promise<$_model.UpdateEnsSaleControlResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateEnsSaleControlWithOptions(request, runtime);
  }

  /**
   * Updates the image of an Android in Container (AIC) instance.
   * 
   * @param tmpReq - UpgradeAICInstanceImageRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpgradeAICInstanceImageResponse
   */
  async upgradeAICInstanceImageWithOptions(tmpReq: $_model.UpgradeAICInstanceImageRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpgradeAICInstanceImageResponse> {
    tmpReq.validate();
    let request = new $_model.UpgradeAICInstanceImageShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.serverIds)) {
      request.serverIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.serverIds, "ServerIds", "json");
    }

    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpgradeAICInstanceImage",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpgradeAICInstanceImageResponse>(await this.callApi(params, req, runtime), new $_model.UpgradeAICInstanceImageResponse({}));
  }

  /**
   * Updates the image of an Android in Container (AIC) instance.
   * 
   * @param request - UpgradeAICInstanceImageRequest
   * @returns UpgradeAICInstanceImageResponse
   */
  async upgradeAICInstanceImage(request: $_model.UpgradeAICInstanceImageRequest): Promise<$_model.UpgradeAICInstanceImageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.upgradeAICInstanceImageWithOptions(request, runtime);
  }

  /**
   * Upgrades the container version of an application asynchronously and supports multiple canary release strategies.
   * 
   * @param request - UpgradeApplicationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpgradeApplicationResponse
   */
  async upgradeApplicationWithOptions(request: $_model.UpgradeApplicationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpgradeApplicationResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appId)) {
      query["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.template)) {
      query["Template"] = request.template;
    }

    if (!$dara.isNull(request.timeout)) {
      query["Timeout"] = request.timeout;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpgradeApplication",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpgradeApplicationResponse>(await this.callApi(params, req, runtime), new $_model.UpgradeApplicationResponse({}));
  }

  /**
   * Upgrades the container version of an application asynchronously and supports multiple canary release strategies.
   * 
   * @param request - UpgradeApplicationRequest
   * @returns UpgradeApplicationResponse
   */
  async upgradeApplication(request: $_model.UpgradeApplicationRequest): Promise<$_model.UpgradeApplicationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.upgradeApplicationWithOptions(request, runtime);
  }

  /**
   * Upgrades the versions of cluster add-on instances.
   * 
   * @remarks
   * - The maximum call frequency per user is 10 calls per second.
   * - Creating a cluster is an asynchronous operation. After the API call returns, you must wait 10 to 20 minutes for the cluster initialization to complete. During this process, you can call the DescribeClustersV1 operation to query the cluster creation status. After the cluster is created, you can call the DescribeClusterUserKubeconfig operation to obtain the cluster certificate.
   * 
   * @param tmpReq - UpgradeClusterAddonsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpgradeClusterAddonsResponse
   */
  async upgradeClusterAddonsWithOptions(tmpReq: $_model.UpgradeClusterAddonsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpgradeClusterAddonsResponse> {
    tmpReq.validate();
    let request = new $_model.UpgradeClusterAddonsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.addons)) {
      request.addonsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.addons, "Addons", "json");
    }

    let query = { };
    if (!$dara.isNull(request.addonsShrink)) {
      query["Addons"] = request.addonsShrink;
    }

    if (!$dara.isNull(request.clusterId)) {
      query["ClusterId"] = request.clusterId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpgradeClusterAddons",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpgradeClusterAddonsResponse>(await this.callApi(params, req, runtime), new $_model.UpgradeClusterAddonsResponse({}));
  }

  /**
   * Upgrades the versions of cluster add-on instances.
   * 
   * @remarks
   * - The maximum call frequency per user is 10 calls per second.
   * - Creating a cluster is an asynchronous operation. After the API call returns, you must wait 10 to 20 minutes for the cluster initialization to complete. During this process, you can call the DescribeClustersV1 operation to query the cluster creation status. After the cluster is created, you can call the DescribeClusterUserKubeconfig operation to obtain the cluster certificate.
   * 
   * @param request - UpgradeClusterAddonsRequest
   * @returns UpgradeClusterAddonsResponse
   */
  async upgradeClusterAddons(request: $_model.UpgradeClusterAddonsRequest): Promise<$_model.UpgradeClusterAddonsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.upgradeClusterAddonsWithOptions(request, runtime);
  }

  /**
   * Uploads a new AIC public key.
   * 
   * @param request - UploadAICPublicKeyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UploadAICPublicKeyResponse
   */
  async uploadAICPublicKeyWithOptions(request: $_model.UploadAICPublicKeyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UploadAICPublicKeyResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.content)) {
      query["Content"] = request.content;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.keyGroup)) {
      query["KeyGroup"] = request.keyGroup;
    }

    if (!$dara.isNull(request.keyName)) {
      query["KeyName"] = request.keyName;
    }

    if (!$dara.isNull(request.keyType)) {
      query["KeyType"] = request.keyType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UploadAICPublicKey",
      version: "2017-11-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UploadAICPublicKeyResponse>(await this.callApi(params, req, runtime), new $_model.UploadAICPublicKeyResponse({}));
  }

  /**
   * Uploads a new AIC public key.
   * 
   * @param request - UploadAICPublicKeyRequest
   * @returns UploadAICPublicKeyResponse
   */
  async uploadAICPublicKey(request: $_model.UploadAICPublicKeyRequest): Promise<$_model.UploadAICPublicKeyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.uploadAICPublicKeyWithOptions(request, runtime);
  }

}
