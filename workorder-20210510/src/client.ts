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
    this._productId = "Workorder";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "central";
    this._endpointMap = {
      'ap-northeast-1': "workorder.ap-northeast-1.aliyuncs.com",
      'ap-southeast-1': "workorder.ap-southeast-1.aliyuncs.com",
      'ap-northeast-2': "pai-dlc.ap-northeast-2.aliyuncs.com",
      'ap-southeast-6': "r-kvstore.ap-southeast-6.aliyuncs.com",
      'ap-southeast-7': "clickhouse.aliyuncs.com",
      'ap-southeast-8': "mongodb.ap-southeast-8.aliyuncs.com",
      'cn-fuzhou': "cs.cn-fuzhou.aliyuncs.com",
      'cn-guangzhou': "imm.cn-guangzhou.aliyuncs.com",
      'cn-heyuan': "vpc.cn-heyuan.aliyuncs.com",
      'cn-nanjing': "nlb.cn-nanjing.aliyuncs.com",
      'cn-wuhan-lr': "dts.cn-wuhan-lr.aliyuncs.com",
      'cn-wulanchabu': "paillmtrace.cn-wulanchabu.aliyuncs.com",
      'cn-zhengzhou-jva': "mse.cn-zhengzhou-jva.aliyuncs.com",
      'cn-zhongwei': "eflo-controller.cn-zhongwei.aliyuncs.com",
      'mq-internet-access': "ons-share.aliyuncs.com",
      'us-southeast-1': "oos.us-southeast-1.aliyuncs.com",
      'sa-east-1': "acc.sa-east-1.aliyuncs.com",
      'na-south-1': "mongodb.na-south-1.aliyuncs.com",
      'eu-west-3': "kms.eu-west-3.aliyuncs.com",
      'eu-west-2': "nas.eu-west-2.aliyuncs.com",
      public: "acm.public.aliyuncs.com",
      'me-central-1': "mse.me-central-1.aliyuncs.com",
      'cn-wulanchabu-gic-1': "cs.cn-wulanchabu-gic-1.aliyuncs.com",
      'cn-heyuan-acdr-1': "ros.aliyuncs.com",
    };
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("workorder", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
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
   * @param request - CloseTicketRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CloseTicketResponse
   */
  async closeTicketWithOptions(request: $_model.CloseTicketRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CloseTicketResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.ticketId)) {
      body["TicketId"] = request.ticketId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CloseTicket",
      version: "2021-05-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CloseTicketResponse>(await this.callApi(params, req, runtime), new $_model.CloseTicketResponse({}));
  }

  /**
   * @param request - CloseTicketRequest
   * @returns CloseTicketResponse
   */
  async closeTicket(request: $_model.CloseTicketRequest): Promise<$_model.CloseTicketResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.closeTicketWithOptions(request, runtime);
  }

  /**
   * @param request - CreateTicketRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateTicketResponse
   */
  async createTicketWithOptions(request: $_model.CreateTicketRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateTicketResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.categoryId)) {
      body["CategoryId"] = request.categoryId;
    }

    if (!$dara.isNull(request.description)) {
      body["Description"] = request.description;
    }

    if (!$dara.isNull(request.severity)) {
      body["Severity"] = request.severity;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateTicket",
      version: "2021-05-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateTicketResponse>(await this.callApi(params, req, runtime), new $_model.CreateTicketResponse({}));
  }

  /**
   * @param request - CreateTicketRequest
   * @returns CreateTicketResponse
   */
  async createTicket(request: $_model.CreateTicketRequest): Promise<$_model.CreateTicketResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createTicketWithOptions(request, runtime);
  }

  /**
   * @param request - GetMessageTagRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetMessageTagResponse
   */
  async getMessageTagWithOptions(request: $_model.GetMessageTagRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetMessageTagResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "GetMessageTag",
      version: "2021-05-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetMessageTagResponse>(await this.callApi(params, req, runtime), new $_model.GetMessageTagResponse({}));
  }

  /**
   * @param request - GetMessageTagRequest
   * @returns GetMessageTagResponse
   */
  async getMessageTag(request: $_model.GetMessageTagRequest): Promise<$_model.GetMessageTagResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getMessageTagWithOptions(request, runtime);
  }

  /**
   * @param request - ListCategoriesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListCategoriesResponse
   */
  async listCategoriesWithOptions(request: $_model.ListCategoriesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListCategoriesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.parentId)) {
      query["ParentId"] = request.parentId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListCategories",
      version: "2021-05-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListCategoriesResponse>(await this.callApi(params, req, runtime), new $_model.ListCategoriesResponse({}));
  }

  /**
   * @param request - ListCategoriesRequest
   * @returns ListCategoriesResponse
   */
  async listCategories(request: $_model.ListCategoriesRequest): Promise<$_model.ListCategoriesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listCategoriesWithOptions(request, runtime);
  }

  /**
   * @param request - ListProductsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListProductsResponse
   */
  async listProductsWithOptions(request: $_model.ListProductsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListProductsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListProducts",
      version: "2021-05-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListProductsResponse>(await this.callApi(params, req, runtime), new $_model.ListProductsResponse({}));
  }

  /**
   * @param request - ListProductsRequest
   * @returns ListProductsResponse
   */
  async listProducts(request: $_model.ListProductsRequest): Promise<$_model.ListProductsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listProductsWithOptions(request, runtime);
  }

  /**
   * @param request - ListTicketNotesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListTicketNotesResponse
   */
  async listTicketNotesWithOptions(request: $_model.ListTicketNotesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListTicketNotesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ticketId)) {
      query["TicketId"] = request.ticketId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListTicketNotes",
      version: "2021-05-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListTicketNotesResponse>(await this.callApi(params, req, runtime), new $_model.ListTicketNotesResponse({}));
  }

  /**
   * @param request - ListTicketNotesRequest
   * @returns ListTicketNotesResponse
   */
  async listTicketNotes(request: $_model.ListTicketNotesRequest): Promise<$_model.ListTicketNotesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listTicketNotesWithOptions(request, runtime);
  }

  /**
   * @param request - ListTicketsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListTicketsResponse
   */
  async listTicketsWithOptions(request: $_model.ListTicketsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListTicketsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.beginDate)) {
      query["BeginDate"] = request.beginDate;
    }

    if (!$dara.isNull(request.endDate)) {
      query["EndDate"] = request.endDate;
    }

    if (!$dara.isNull(request.keyword)) {
      query["Keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.statusList)) {
      query["StatusList"] = request.statusList;
    }

    if (!$dara.isNull(request.ticketId)) {
      query["TicketId"] = request.ticketId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListTickets",
      version: "2021-05-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListTicketsResponse>(await this.callApi(params, req, runtime), new $_model.ListTicketsResponse({}));
  }

  /**
   * @param request - ListTicketsRequest
   * @returns ListTicketsResponse
   */
  async listTickets(request: $_model.ListTicketsRequest): Promise<$_model.ListTicketsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listTicketsWithOptions(request, runtime);
  }

  /**
   * @param request - ReplyTicketRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ReplyTicketResponse
   */
  async replyTicketWithOptions(request: $_model.ReplyTicketRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ReplyTicketResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.content)) {
      body["Content"] = request.content;
    }

    if (!$dara.isNull(request.secContent)) {
      body["SecContent"] = request.secContent;
    }

    if (!$dara.isNull(request.ticketId)) {
      body["TicketId"] = request.ticketId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ReplyTicket",
      version: "2021-05-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ReplyTicketResponse>(await this.callApi(params, req, runtime), new $_model.ReplyTicketResponse({}));
  }

  /**
   * @param request - ReplyTicketRequest
   * @returns ReplyTicketResponse
   */
  async replyTicket(request: $_model.ReplyTicketRequest): Promise<$_model.ReplyTicketResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.replyTicketWithOptions(request, runtime);
  }

}
