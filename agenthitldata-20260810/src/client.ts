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
    this._productId = "AgentHITLData";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "";
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("agenthitldata", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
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
   * Queries the details of an approval ticket by approval ticket ID, including the action plan, risk summary, approval status, assigned approvers, and actual processing records. You can obtain the approval ticket ID by calling ListApprovals.
   * 
   * @param request - GetApprovalRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetApprovalResponse
   */
  async getApprovalWithOptions(request: $_model.GetApprovalRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetApprovalResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.approvalReqId)) {
      query["ApprovalReqId"] = request.approvalReqId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetApproval",
      version: "2026-08-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetApprovalResponse>(await this.callApi(params, req, runtime), new $_model.GetApprovalResponse({}));
  }

  /**
   * Queries the details of an approval ticket by approval ticket ID, including the action plan, risk summary, approval status, assigned approvers, and actual processing records. You can obtain the approval ticket ID by calling ListApprovals.
   * 
   * @param request - GetApprovalRequest
   * @returns GetApprovalResponse
   */
  async getApproval(request: $_model.GetApprovalRequest): Promise<$_model.GetApprovalResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getApprovalWithOptions(request, runtime);
  }

  /**
   * Queries approval summaries by view with paging and supports filtering by approval status. You can invoke GetApprovalDetail with the returned approval ID to view the operation plan and approver information.
   * 
   * @param request - ListApprovalsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListApprovalsResponse
   */
  async listApprovalsWithOptions(request: $_model.ListApprovalsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListApprovalsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.statusFilter)) {
      query["StatusFilter"] = request.statusFilter;
    }

    if (!$dara.isNull(request.viewType)) {
      query["ViewType"] = request.viewType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListApprovals",
      version: "2026-08-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListApprovalsResponse>(await this.callApi(params, req, runtime), new $_model.ListApprovalsResponse({}));
  }

  /**
   * Queries approval summaries by view with paging and supports filtering by approval status. You can invoke GetApprovalDetail with the returned approval ID to view the operation plan and approver information.
   * 
   * @param request - ListApprovalsRequest
   * @returns ListApprovalsResponse
   */
  async listApprovals(request: $_model.ListApprovalsRequest): Promise<$_model.ListApprovalsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listApprovalsWithOptions(request, runtime);
  }

  /**
   * Approves, rejects, or recalls a pending approval request and returns the updated status. You can call GetApprovalDetail to view the operation plan, current status, and designated approvers.
   * 
   * @param request - ProcessApprovalRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ProcessApprovalResponse
   */
  async processApprovalWithOptions(request: $_model.ProcessApprovalRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ProcessApprovalResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.approvalReqId)) {
      query["ApprovalReqId"] = request.approvalReqId;
    }

    if (!$dara.isNull(request.decision)) {
      query["Decision"] = request.decision;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ProcessApproval",
      version: "2026-08-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ProcessApprovalResponse>(await this.callApi(params, req, runtime), new $_model.ProcessApprovalResponse({}));
  }

  /**
   * Approves, rejects, or recalls a pending approval request and returns the updated status. You can call GetApprovalDetail to view the operation plan, current status, and designated approvers.
   * 
   * @param request - ProcessApprovalRequest
   * @returns ProcessApprovalResponse
   */
  async processApproval(request: $_model.ProcessApprovalRequest): Promise<$_model.ProcessApprovalResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.processApprovalWithOptions(request, runtime);
  }

}
