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
    this._productId = "Agency";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "regional";
    this._endpointMap = {
      'ap-northeast-1': "agency.aliyuncs.com",
      'ap-northeast-2-pop': "agency.aliyuncs.com",
      'ap-south-1': "agency.aliyuncs.com",
      'ap-southeast-2': "agency.aliyuncs.com",
      'ap-southeast-3': "agency.aliyuncs.com",
      'ap-southeast-5': "agency.aliyuncs.com",
      'cn-beijing': "agency.aliyuncs.com",
      'cn-beijing-finance-1': "agency.aliyuncs.com",
      'cn-beijing-finance-pop': "agency.aliyuncs.com",
      'cn-beijing-gov-1': "agency.aliyuncs.com",
      'cn-beijing-nu16-b01': "agency.aliyuncs.com",
      'cn-chengdu': "agency.aliyuncs.com",
      'cn-edge-1': "agency.aliyuncs.com",
      'cn-fujian': "agency.aliyuncs.com",
      'cn-haidian-cm12-c01': "agency.aliyuncs.com",
      'cn-hangzhou': "agency.aliyuncs.com",
      'cn-hangzhou-bj-b01': "agency.aliyuncs.com",
      'cn-hangzhou-finance': "agency.aliyuncs.com",
      'cn-hangzhou-internal-prod-1': "agency.aliyuncs.com",
      'cn-hangzhou-internal-test-1': "agency.aliyuncs.com",
      'cn-hangzhou-internal-test-2': "agency.aliyuncs.com",
      'cn-hangzhou-internal-test-3': "agency.aliyuncs.com",
      'cn-hangzhou-test-306': "agency.aliyuncs.com",
      'cn-hongkong': "agency.aliyuncs.com",
      'cn-hongkong-finance-pop': "agency.aliyuncs.com",
      'cn-huhehaote': "agency.aliyuncs.com",
      'cn-huhehaote-nebula-1': "agency.aliyuncs.com",
      'cn-north-2-gov-1': "agency.aliyuncs.com",
      'cn-qingdao': "agency.aliyuncs.com",
      'cn-qingdao-nebula': "agency.aliyuncs.com",
      'cn-shanghai': "agency.aliyuncs.com",
      'cn-shanghai-et15-b01': "agency.aliyuncs.com",
      'cn-shanghai-et2-b01': "agency.aliyuncs.com",
      'cn-shanghai-finance-1': "agency.aliyuncs.com",
      'cn-shanghai-inner': "agency.aliyuncs.com",
      'cn-shanghai-internal-test-1': "agency.aliyuncs.com",
      'cn-shenzhen': "agency.aliyuncs.com",
      'cn-shenzhen-finance-1': "agency.aliyuncs.com",
      'cn-shenzhen-inner': "agency.aliyuncs.com",
      'cn-shenzhen-st4-d01': "agency.aliyuncs.com",
      'cn-shenzhen-su18-b01': "agency.aliyuncs.com",
      'cn-wuhan': "agency.aliyuncs.com",
      'cn-wulanchabu': "agency.aliyuncs.com",
      'cn-yushanfang': "agency.aliyuncs.com",
      'cn-zhangbei': "agency.aliyuncs.com",
      'cn-zhangbei-na61-b01': "agency.aliyuncs.com",
      'cn-zhangjiakou': "agency.aliyuncs.com",
      'cn-zhangjiakou-na62-a01': "agency.aliyuncs.com",
      'cn-zhengzhou-nebula-1': "agency.aliyuncs.com",
      'eu-central-1': "agency.aliyuncs.com",
      'eu-west-1': "agency.aliyuncs.com",
      'eu-west-1-oxs': "agency.aliyuncs.com",
      'me-east-1': "agency.aliyuncs.com",
      'rus-west-1-pop': "agency.aliyuncs.com",
      'us-east-1': "agency.aliyuncs.com",
      'us-west-1': "agency.aliyuncs.com",
    };
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("agency", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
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
   * Creates a customer note.
   * 
   * @param request - CustomerNoteCreateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CustomerNoteCreateResponse
   */
  async customerNoteCreateWithOptions(request: $_model.CustomerNoteCreateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CustomerNoteCreateResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.contactInformation)) {
      body["ContactInformation"] = request.contactInformation;
    }

    if (!$dara.isNull(request.contactName)) {
      body["ContactName"] = request.contactName;
    }

    if (!$dara.isNull(request.customerName)) {
      body["CustomerName"] = request.customerName;
    }

    if (!$dara.isNull(request.customerUid)) {
      body["CustomerUid"] = request.customerUid;
    }

    if (!$dara.isNull(request.noteContent)) {
      body["NoteContent"] = request.noteContent;
    }

    if (!$dara.isNull(request.touchDate)) {
      body["TouchDate"] = request.touchDate;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CustomerNoteCreate",
      version: "2025-02-27",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CustomerNoteCreateResponse>(await this.callApi(params, req, runtime), new $_model.CustomerNoteCreateResponse({}));
  }

  /**
   * Creates a customer note.
   * 
   * @param request - CustomerNoteCreateRequest
   * @returns CustomerNoteCreateResponse
   */
  async customerNoteCreate(request: $_model.CustomerNoteCreateRequest): Promise<$_model.CustomerNoteCreateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.customerNoteCreateWithOptions(request, runtime);
  }

  /**
   * Updates a customer note.
   * 
   * @param request - CustomerNoteEditRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CustomerNoteEditResponse
   */
  async customerNoteEditWithOptions(request: $_model.CustomerNoteEditRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CustomerNoteEditResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.contactInformation)) {
      body["ContactInformation"] = request.contactInformation;
    }

    if (!$dara.isNull(request.contactName)) {
      body["ContactName"] = request.contactName;
    }

    if (!$dara.isNull(request.noteContent)) {
      body["NoteContent"] = request.noteContent;
    }

    if (!$dara.isNull(request.noteId)) {
      body["NoteId"] = request.noteId;
    }

    if (!$dara.isNull(request.touchDate)) {
      body["TouchDate"] = request.touchDate;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CustomerNoteEdit",
      version: "2025-02-27",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CustomerNoteEditResponse>(await this.callApi(params, req, runtime), new $_model.CustomerNoteEditResponse({}));
  }

  /**
   * Updates a customer note.
   * 
   * @param request - CustomerNoteEditRequest
   * @returns CustomerNoteEditResponse
   */
  async customerNoteEdit(request: $_model.CustomerNoteEditRequest): Promise<$_model.CustomerNoteEditResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.customerNoteEditWithOptions(request, runtime);
  }

  /**
   * Queries the list of customer notes by using paging.
   * 
   * @param request - CustomerNoteListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CustomerNoteListResponse
   */
  async customerNoteListWithOptions(request: $_model.CustomerNoteListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CustomerNoteListResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.customerUid)) {
      body["CustomerUid"] = request.customerUid;
    }

    if (!$dara.isNull(request.pageNum)) {
      body["PageNum"] = request.pageNum;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["PageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CustomerNoteList",
      version: "2025-02-27",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CustomerNoteListResponse>(await this.callApi(params, req, runtime), new $_model.CustomerNoteListResponse({}));
  }

  /**
   * Queries the list of customer notes by using paging.
   * 
   * @param request - CustomerNoteListRequest
   * @returns CustomerNoteListResponse
   */
  async customerNoteList(request: $_model.CustomerNoteListRequest): Promise<$_model.CustomerNoteListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.customerNoteListWithOptions(request, runtime);
  }

  /**
   * Queries the details of a customer note.
   * 
   * @param request - CustomerNoteListDetailRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CustomerNoteListDetailResponse
   */
  async customerNoteListDetailWithOptions(request: $_model.CustomerNoteListDetailRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CustomerNoteListDetailResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.noteId)) {
      body["NoteId"] = request.noteId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CustomerNoteListDetail",
      version: "2025-02-27",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CustomerNoteListDetailResponse>(await this.callApi(params, req, runtime), new $_model.CustomerNoteListDetailResponse({}));
  }

  /**
   * Queries the details of a customer note.
   * 
   * @param request - CustomerNoteListDetailRequest
   * @returns CustomerNoteListDetailResponse
   */
  async customerNoteListDetail(request: $_model.CustomerNoteListDetailRequest): Promise<$_model.CustomerNoteListDetailResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.customerNoteListDetailWithOptions(request, runtime);
  }

  /**
   * Queries the bill export file for a specific billing cycle of a domestic partner and pushes the file to the OSS bucket specified by the partner.
   * 
   * @remarks
   * 1. You must call this operation by using an Alibaba Cloud account (Alibaba Cloud UID).
   * 2. The caller must be a valid ecosystem distribution partner.
   * 3. If you call this operation multiple times for the same billing cycle within the minimum interval (8 hours by default), the system returns the previously generated file and does not export it again.
   * 4. If a generated file is matched for a historical billing cycle (3 months by default), the system reuses the file and does not export it again.
   * 5. Billing cycle range: Only billing cycles within a specific number of recent months (12 months by default) are supported.
   * 
   * @param request - GetBillDetailFileListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetBillDetailFileListResponse
   */
  async getBillDetailFileListWithOptions(request: $_model.GetBillDetailFileListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetBillDetailFileListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.billMonth)) {
      query["BillMonth"] = request.billMonth;
    }

    if (!$dara.isNull(request.ossAccessKeyId)) {
      query["OssAccessKeyId"] = request.ossAccessKeyId;
    }

    if (!$dara.isNull(request.ossAccessKeySecret)) {
      query["OssAccessKeySecret"] = request.ossAccessKeySecret;
    }

    if (!$dara.isNull(request.ossBucketName)) {
      query["OssBucketName"] = request.ossBucketName;
    }

    if (!$dara.isNull(request.ossEndpoint)) {
      query["OssEndpoint"] = request.ossEndpoint;
    }

    if (!$dara.isNull(request.ossRegion)) {
      query["OssRegion"] = request.ossRegion;
    }

    if (!$dara.isNull(request.ossSecurityToken)) {
      query["OssSecurityToken"] = request.ossSecurityToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetBillDetailFileList",
      version: "2025-02-27",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetBillDetailFileListResponse>(await this.callApi(params, req, runtime), new $_model.GetBillDetailFileListResponse({}));
  }

  /**
   * Queries the bill export file for a specific billing cycle of a domestic partner and pushes the file to the OSS bucket specified by the partner.
   * 
   * @remarks
   * 1. You must call this operation by using an Alibaba Cloud account (Alibaba Cloud UID).
   * 2. The caller must be a valid ecosystem distribution partner.
   * 3. If you call this operation multiple times for the same billing cycle within the minimum interval (8 hours by default), the system returns the previously generated file and does not export it again.
   * 4. If a generated file is matched for a historical billing cycle (3 months by default), the system reuses the file and does not export it again.
   * 5. Billing cycle range: Only billing cycles within a specific number of recent months (12 months by default) are supported.
   * 
   * @param request - GetBillDetailFileListRequest
   * @returns GetBillDetailFileListResponse
   */
  async getBillDetailFileList(request: $_model.GetBillDetailFileListRequest): Promise<$_model.GetBillDetailFileListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getBillDetailFileListWithOptions(request, runtime);
  }

  /**
   * Queries the commission details of a partner.
   * 
   * @param request - GetCommissionDetailFileListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetCommissionDetailFileListResponse
   */
  async getCommissionDetailFileListWithOptions(request: $_model.GetCommissionDetailFileListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetCommissionDetailFileListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.billMonth)) {
      query["BillMonth"] = request.billMonth;
    }

    if (!$dara.isNull(request.ossAccessKeyId)) {
      query["OssAccessKeyId"] = request.ossAccessKeyId;
    }

    if (!$dara.isNull(request.ossAccessKeySecret)) {
      query["OssAccessKeySecret"] = request.ossAccessKeySecret;
    }

    if (!$dara.isNull(request.ossBucketName)) {
      query["OssBucketName"] = request.ossBucketName;
    }

    if (!$dara.isNull(request.ossEndpoint)) {
      query["OssEndpoint"] = request.ossEndpoint;
    }

    if (!$dara.isNull(request.ossRegion)) {
      query["OssRegion"] = request.ossRegion;
    }

    if (!$dara.isNull(request.ossSecurityToken)) {
      query["OssSecurityToken"] = request.ossSecurityToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetCommissionDetailFileList",
      version: "2025-02-27",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetCommissionDetailFileListResponse>(await this.callApi(params, req, runtime), new $_model.GetCommissionDetailFileListResponse({}));
  }

  /**
   * Queries the commission details of a partner.
   * 
   * @param request - GetCommissionDetailFileListRequest
   * @returns GetCommissionDetailFileListResponse
   */
  async getCommissionDetailFileList(request: $_model.GetCommissionDetailFileListRequest): Promise<$_model.GetCommissionDetailFileListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getCommissionDetailFileListWithOptions(request, runtime);
  }

  /**
   * Queries the basic details of a customer (basic information block).
   * 
   * @param request - GetCustomerBasicDetailRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetCustomerBasicDetailResponse
   */
  async getCustomerBasicDetailWithOptions(request: $_model.GetCustomerBasicDetailRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetCustomerBasicDetailResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.businessRelationType)) {
      query["BusinessRelationType"] = request.businessRelationType;
    }

    if (!$dara.isNull(request.customerPk)) {
      query["CustomerPk"] = request.customerPk;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetCustomerBasicDetail",
      version: "2025-02-27",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetCustomerBasicDetailResponse>(await this.callApi(params, req, runtime), new $_model.GetCustomerBasicDetailResponse({}));
  }

  /**
   * Queries the basic details of a customer (basic information block).
   * 
   * @param request - GetCustomerBasicDetailRequest
   * @returns GetCustomerBasicDetailResponse
   */
  async getCustomerBasicDetail(request: $_model.GetCustomerBasicDetailRequest): Promise<$_model.GetCustomerBasicDetailResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getCustomerBasicDetailWithOptions(request, runtime);
  }

  /**
   * Queries the customer invitations for a registration record.
   * 
   * @param request - GetCustomerInvitationListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetCustomerInvitationListResponse
   */
  async getCustomerInvitationListWithOptions(request: $_model.GetCustomerInvitationListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetCustomerInvitationListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.recordId)) {
      query["RecordId"] = request.recordId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetCustomerInvitationList",
      version: "2025-02-27",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetCustomerInvitationListResponse>(await this.callApi(params, req, runtime), new $_model.GetCustomerInvitationListResponse({}));
  }

  /**
   * Queries the customer invitations for a registration record.
   * 
   * @param request - GetCustomerInvitationListRequest
   * @returns GetCustomerInvitationListResponse
   */
  async getCustomerInvitationList(request: $_model.GetCustomerInvitationListRequest): Promise<$_model.GetCustomerInvitationListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getCustomerInvitationListWithOptions(request, runtime);
  }

  /**
   * Performs a paging query to retrieve the customers associated with a partner.
   * 
   * @param tmpReq - GetCustomerListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetCustomerListResponse
   */
  async getCustomerListWithOptions(tmpReq: $_model.GetCustomerListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetCustomerListResponse> {
    tmpReq.validate();
    let request = new $_model.GetCustomerListShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.globalConsumptionTag)) {
      request.globalConsumptionTagShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.globalConsumptionTag, "GlobalConsumptionTag", "json");
    }

    if (!$dara.isNull(tmpReq.maasConsumptionTag)) {
      request.maasConsumptionTagShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.maasConsumptionTag, "MaasConsumptionTag", "json");
    }

    let query = { };
    if (!$dara.isNull(request.businessRelationType)) {
      query["BusinessRelationType"] = request.businessRelationType;
    }

    if (!$dara.isNull(request.cashBalanceMax)) {
      query["CashBalanceMax"] = request.cashBalanceMax;
    }

    if (!$dara.isNull(request.cashBalanceMin)) {
      query["CashBalanceMin"] = request.cashBalanceMin;
    }

    if (!$dara.isNull(request.customerAccount)) {
      query["CustomerAccount"] = request.customerAccount;
    }

    if (!$dara.isNull(request.customerClassification)) {
      query["CustomerClassification"] = request.customerClassification;
    }

    if (!$dara.isNull(request.customerPk)) {
      query["CustomerPk"] = request.customerPk;
    }

    if (!$dara.isNull(request.customerRebateType)) {
      query["CustomerRebateType"] = request.customerRebateType;
    }

    if (!$dara.isNull(request.globalConsumptionTagShrink)) {
      query["GlobalConsumptionTag"] = request.globalConsumptionTagShrink;
    }

    if (!$dara.isNull(request.isNewCustomer)) {
      query["IsNewCustomer"] = request.isNewCustomer;
    }

    if (!$dara.isNull(request.maasConsumptionTagShrink)) {
      query["MaasConsumptionTag"] = request.maasConsumptionTagShrink;
    }

    if (!$dara.isNull(request.maasLibraryType)) {
      query["MaasLibraryType"] = request.maasLibraryType;
    }

    if (!$dara.isNull(request.pageNum)) {
      query["PageNum"] = request.pageNum;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.paymentNotificationStatus)) {
      query["PaymentNotificationStatus"] = request.paymentNotificationStatus;
    }

    if (!$dara.isNull(request.pendingInvoiceAmountMax)) {
      query["PendingInvoiceAmountMax"] = request.pendingInvoiceAmountMax;
    }

    if (!$dara.isNull(request.pendingInvoiceAmountMin)) {
      query["PendingInvoiceAmountMin"] = request.pendingInvoiceAmountMin;
    }

    if (!$dara.isNull(request.planReleaseDateEnd)) {
      query["PlanReleaseDateEnd"] = request.planReleaseDateEnd;
    }

    if (!$dara.isNull(request.planReleaseDateStart)) {
      query["PlanReleaseDateStart"] = request.planReleaseDateStart;
    }

    if (!$dara.isNull(request.planReleaseReason)) {
      query["PlanReleaseReason"] = request.planReleaseReason;
    }

    if (!$dara.isNull(request.realName)) {
      query["RealName"] = request.realName;
    }

    if (!$dara.isNull(request.reportType)) {
      query["ReportType"] = request.reportType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetCustomerList",
      version: "2025-02-27",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetCustomerListResponse>(await this.callApi(params, req, runtime), new $_model.GetCustomerListResponse({}));
  }

  /**
   * Performs a paging query to retrieve the customers associated with a partner.
   * 
   * @param request - GetCustomerListRequest
   * @returns GetCustomerListResponse
   */
  async getCustomerList(request: $_model.GetCustomerListRequest): Promise<$_model.GetCustomerListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getCustomerListWithOptions(request, runtime);
  }

  /**
   * Queries partner customer acquisition orders.
   * 
   * @param tmpReq - GetCustomerOrderListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetCustomerOrderListResponse
   */
  async getCustomerOrderListWithOptions(tmpReq: $_model.GetCustomerOrderListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetCustomerOrderListResponse> {
    tmpReq.validate();
    let request = new $_model.GetCustomerOrderListShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.orderTypeList)) {
      request.orderTypeListShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.orderTypeList, "OrderTypeList", "json");
    }

    let query = { };
    if (!$dara.isNull(request.customerAccount)) {
      query["CustomerAccount"] = request.customerAccount;
    }

    if (!$dara.isNull(request.customerUid)) {
      query["CustomerUid"] = request.customerUid;
    }

    if (!$dara.isNull(request.orderCreateAfter)) {
      query["OrderCreateAfter"] = request.orderCreateAfter;
    }

    if (!$dara.isNull(request.orderCreateBefore)) {
      query["OrderCreateBefore"] = request.orderCreateBefore;
    }

    if (!$dara.isNull(request.orderId)) {
      query["OrderId"] = request.orderId;
    }

    if (!$dara.isNull(request.orderPayAfter)) {
      query["OrderPayAfter"] = request.orderPayAfter;
    }

    if (!$dara.isNull(request.orderPayBefore)) {
      query["OrderPayBefore"] = request.orderPayBefore;
    }

    if (!$dara.isNull(request.orderStatus)) {
      query["OrderStatus"] = request.orderStatus;
    }

    if (!$dara.isNull(request.orderTypeListShrink)) {
      query["OrderTypeList"] = request.orderTypeListShrink;
    }

    if (!$dara.isNull(request.pageNo)) {
      query["PageNo"] = request.pageNo;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.payAmountAfter)) {
      query["PayAmountAfter"] = request.payAmountAfter;
    }

    if (!$dara.isNull(request.payAmountBefore)) {
      query["PayAmountBefore"] = request.payAmountBefore;
    }

    if (!$dara.isNull(request.payType)) {
      query["PayType"] = request.payType;
    }

    if (!$dara.isNull(request.productCode)) {
      query["ProductCode"] = request.productCode;
    }

    if (!$dara.isNull(request.productName)) {
      query["ProductName"] = request.productName;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    if (!$dara.isNull(request.ramAccountForCustomerManager)) {
      query["RamAccountForCustomerManager"] = request.ramAccountForCustomerManager;
    }

    if (!$dara.isNull(request.rebateType)) {
      query["RebateType"] = request.rebateType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetCustomerOrderList",
      version: "2025-02-27",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetCustomerOrderListResponse>(await this.callApi(params, req, runtime), new $_model.GetCustomerOrderListResponse({}));
  }

  /**
   * Queries partner customer acquisition orders.
   * 
   * @param request - GetCustomerOrderListRequest
   * @returns GetCustomerOrderListResponse
   */
  async getCustomerOrderList(request: $_model.GetCustomerOrderListRequest): Promise<$_model.GetCustomerOrderListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getCustomerOrderListWithOptions(request, runtime);
  }

  /**
   * Queries a list of customer registration records by using paging.
   * 
   * @param request - GetCustomerReportListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetCustomerReportListResponse
   */
  async getCustomerReportListWithOptions(request: $_model.GetCustomerReportListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetCustomerReportListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.applyType)) {
      query["ApplyType"] = request.applyType;
    }

    if (!$dara.isNull(request.businessRelationType)) {
      query["BusinessRelationType"] = request.businessRelationType;
    }

    if (!$dara.isNull(request.customerAccount)) {
      query["CustomerAccount"] = request.customerAccount;
    }

    if (!$dara.isNull(request.customerPk)) {
      query["CustomerPk"] = request.customerPk;
    }

    if (!$dara.isNull(request.pageNum)) {
      query["PageNum"] = request.pageNum;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.reportInvalidTimeEnd)) {
      query["ReportInvalidTimeEnd"] = request.reportInvalidTimeEnd;
    }

    if (!$dara.isNull(request.reportInvalidTimeStart)) {
      query["ReportInvalidTimeStart"] = request.reportInvalidTimeStart;
    }

    if (!$dara.isNull(request.reportName)) {
      query["ReportName"] = request.reportName;
    }

    if (!$dara.isNull(request.reportStatus)) {
      query["ReportStatus"] = request.reportStatus;
    }

    if (!$dara.isNull(request.reportTimeEnd)) {
      query["ReportTimeEnd"] = request.reportTimeEnd;
    }

    if (!$dara.isNull(request.reportTimeStart)) {
      query["ReportTimeStart"] = request.reportTimeStart;
    }

    if (!$dara.isNull(request.sceneType)) {
      query["SceneType"] = request.sceneType;
    }

    if (!$dara.isNull(request.submittedByAccount)) {
      query["SubmittedByAccount"] = request.submittedByAccount;
    }

    if (!$dara.isNull(request.submittedByName)) {
      query["SubmittedByName"] = request.submittedByName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetCustomerReportList",
      version: "2025-02-27",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetCustomerReportListResponse>(await this.callApi(params, req, runtime), new $_model.GetCustomerReportListResponse({}));
  }

  /**
   * Queries a list of customer registration records by using paging.
   * 
   * @param request - GetCustomerReportListRequest
   * @returns GetCustomerReportListResponse
   */
  async getCustomerReportList(request: $_model.GetCustomerReportListRequest): Promise<$_model.GetCustomerReportListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getCustomerReportListWithOptions(request, runtime);
  }

  /**
   * Downloads the commission details of international partners.
   * 
   * @remarks
   * Ensure that the current caller account is a T1 distribution partner. 
   * <notice>Available only on the international site.</notice>
   * 
   * @param request - GetIntlCommissionDetailFileListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetIntlCommissionDetailFileListResponse
   */
  async getIntlCommissionDetailFileListWithOptions(request: $_model.GetIntlCommissionDetailFileListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetIntlCommissionDetailFileListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.billMonth)) {
      query["BillMonth"] = request.billMonth;
    }

    if (!$dara.isNull(request.ossAccessKeyId)) {
      query["OssAccessKeyId"] = request.ossAccessKeyId;
    }

    if (!$dara.isNull(request.ossAccessKeySecret)) {
      query["OssAccessKeySecret"] = request.ossAccessKeySecret;
    }

    if (!$dara.isNull(request.ossBucketName)) {
      query["OssBucketName"] = request.ossBucketName;
    }

    if (!$dara.isNull(request.ossEndpoint)) {
      query["OssEndpoint"] = request.ossEndpoint;
    }

    if (!$dara.isNull(request.ossRegion)) {
      query["OssRegion"] = request.ossRegion;
    }

    if (!$dara.isNull(request.ossSecurityToken)) {
      query["OssSecurityToken"] = request.ossSecurityToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetIntlCommissionDetailFileList",
      version: "2025-02-27",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetIntlCommissionDetailFileListResponse>(await this.callApi(params, req, runtime), new $_model.GetIntlCommissionDetailFileListResponse({}));
  }

  /**
   * Downloads the commission details of international partners.
   * 
   * @remarks
   * Ensure that the current caller account is a T1 distribution partner. 
   * <notice>Available only on the international site.</notice>
   * 
   * @param request - GetIntlCommissionDetailFileListRequest
   * @returns GetIntlCommissionDetailFileListResponse
   */
  async getIntlCommissionDetailFileList(request: $_model.GetIntlCommissionDetailFileListRequest): Promise<$_model.GetIntlCommissionDetailFileListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getIntlCommissionDetailFileListWithOptions(request, runtime);
  }

  /**
   * Performs a paging query to retrieve the list of released customers for a partner.
   * 
   * @param request - GetReleasedCustomerListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetReleasedCustomerListResponse
   */
  async getReleasedCustomerListWithOptions(request: $_model.GetReleasedCustomerListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetReleasedCustomerListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.actualReleaseDateEnd)) {
      query["ActualReleaseDateEnd"] = request.actualReleaseDateEnd;
    }

    if (!$dara.isNull(request.actualReleaseDateStart)) {
      query["ActualReleaseDateStart"] = request.actualReleaseDateStart;
    }

    if (!$dara.isNull(request.actualReleaseReason)) {
      query["ActualReleaseReason"] = request.actualReleaseReason;
    }

    if (!$dara.isNull(request.businessRelationType)) {
      query["BusinessRelationType"] = request.businessRelationType;
    }

    if (!$dara.isNull(request.cashBalanceMax)) {
      query["CashBalanceMax"] = request.cashBalanceMax;
    }

    if (!$dara.isNull(request.cashBalanceMin)) {
      query["CashBalanceMin"] = request.cashBalanceMin;
    }

    if (!$dara.isNull(request.customerAccount)) {
      query["CustomerAccount"] = request.customerAccount;
    }

    if (!$dara.isNull(request.customerClassification)) {
      query["CustomerClassification"] = request.customerClassification;
    }

    if (!$dara.isNull(request.customerPk)) {
      query["CustomerPk"] = request.customerPk;
    }

    if (!$dara.isNull(request.customerRebateType)) {
      query["CustomerRebateType"] = request.customerRebateType;
    }

    if (!$dara.isNull(request.pageNum)) {
      query["PageNum"] = request.pageNum;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.paymentNotificationStatus)) {
      query["PaymentNotificationStatus"] = request.paymentNotificationStatus;
    }

    if (!$dara.isNull(request.pendingInvoiceAmountMax)) {
      query["PendingInvoiceAmountMax"] = request.pendingInvoiceAmountMax;
    }

    if (!$dara.isNull(request.pendingInvoiceAmountMin)) {
      query["PendingInvoiceAmountMin"] = request.pendingInvoiceAmountMin;
    }

    if (!$dara.isNull(request.realName)) {
      query["RealName"] = request.realName;
    }

    if (!$dara.isNull(request.reportType)) {
      query["ReportType"] = request.reportType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetReleasedCustomerList",
      version: "2025-02-27",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetReleasedCustomerListResponse>(await this.callApi(params, req, runtime), new $_model.GetReleasedCustomerListResponse({}));
  }

  /**
   * Performs a paging query to retrieve the list of released customers for a partner.
   * 
   * @param request - GetReleasedCustomerListRequest
   * @returns GetReleasedCustomerListResponse
   */
  async getReleasedCustomerList(request: $_model.GetReleasedCustomerListRequest): Promise<$_model.GetReleasedCustomerListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getReleasedCustomerListWithOptions(request, runtime);
  }

  /**
   * Queries the partner renewal rate.
   * 
   * @param request - GetRenewalRateListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetRenewalRateListResponse
   */
  async getRenewalRateListWithOptions(request: $_model.GetRenewalRateListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetRenewalRateListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.fiscalYearAndQuarter)) {
      query["FiscalYearAndQuarter"] = request.fiscalYearAndQuarter;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetRenewalRateList",
      version: "2025-02-27",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetRenewalRateListResponse>(await this.callApi(params, req, runtime), new $_model.GetRenewalRateListResponse({}));
  }

  /**
   * Queries the partner renewal rate.
   * 
   * @param request - GetRenewalRateListRequest
   * @returns GetRenewalRateListResponse
   */
  async getRenewalRateList(request: $_model.GetRenewalRateListRequest): Promise<$_model.GetRenewalRateListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getRenewalRateListWithOptions(request, runtime);
  }

  /**
   * Queries the list of secondary distributors.
   * 
   * @param request - GetSubPartnerListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetSubPartnerListResponse
   */
  async getSubPartnerListWithOptions(request: $_model.GetSubPartnerListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetSubPartnerListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.pageNo)) {
      query["PageNo"] = request.pageNo;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.subPartnerCompanyName)) {
      query["SubPartnerCompanyName"] = request.subPartnerCompanyName;
    }

    if (!$dara.isNull(request.subPartnerPid)) {
      query["SubPartnerPid"] = request.subPartnerPid;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetSubPartnerList",
      version: "2025-02-27",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetSubPartnerListResponse>(await this.callApi(params, req, runtime), new $_model.GetSubPartnerListResponse({}));
  }

  /**
   * Queries the list of secondary distributors.
   * 
   * @param request - GetSubPartnerListRequest
   * @returns GetSubPartnerListResponse
   */
  async getSubPartnerList(request: $_model.GetSubPartnerListRequest): Promise<$_model.GetSubPartnerListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getSubPartnerListWithOptions(request, runtime);
  }

  /**
   * Queries channel expansion orders.
   * 
   * @param tmpReq - GetSubPartnerOrderListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetSubPartnerOrderListResponse
   */
  async getSubPartnerOrderListWithOptions(tmpReq: $_model.GetSubPartnerOrderListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetSubPartnerOrderListResponse> {
    tmpReq.validate();
    let request = new $_model.GetSubPartnerOrderListShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.orderTypeList)) {
      request.orderTypeListShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.orderTypeList, "OrderTypeList", "json");
    }

    let query = { };
    if (!$dara.isNull(request.orderCreateAfter)) {
      query["OrderCreateAfter"] = request.orderCreateAfter;
    }

    if (!$dara.isNull(request.orderCreateBefore)) {
      query["OrderCreateBefore"] = request.orderCreateBefore;
    }

    if (!$dara.isNull(request.orderId)) {
      query["OrderId"] = request.orderId;
    }

    if (!$dara.isNull(request.orderPayAfter)) {
      query["OrderPayAfter"] = request.orderPayAfter;
    }

    if (!$dara.isNull(request.orderPayBefore)) {
      query["OrderPayBefore"] = request.orderPayBefore;
    }

    if (!$dara.isNull(request.orderStatus)) {
      query["OrderStatus"] = request.orderStatus;
    }

    if (!$dara.isNull(request.orderTypeListShrink)) {
      query["OrderTypeList"] = request.orderTypeListShrink;
    }

    if (!$dara.isNull(request.pageNo)) {
      query["PageNo"] = request.pageNo;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.payAmountAfter)) {
      query["PayAmountAfter"] = request.payAmountAfter;
    }

    if (!$dara.isNull(request.payAmountBefore)) {
      query["PayAmountBefore"] = request.payAmountBefore;
    }

    if (!$dara.isNull(request.payType)) {
      query["PayType"] = request.payType;
    }

    if (!$dara.isNull(request.productCode)) {
      query["ProductCode"] = request.productCode;
    }

    if (!$dara.isNull(request.productName)) {
      query["ProductName"] = request.productName;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    if (!$dara.isNull(request.subPartnerName)) {
      query["SubPartnerName"] = request.subPartnerName;
    }

    if (!$dara.isNull(request.subPartnerUid)) {
      query["SubPartnerUid"] = request.subPartnerUid;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetSubPartnerOrderList",
      version: "2025-02-27",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetSubPartnerOrderListResponse>(await this.callApi(params, req, runtime), new $_model.GetSubPartnerOrderListResponse({}));
  }

  /**
   * Queries channel expansion orders.
   * 
   * @param request - GetSubPartnerOrderListRequest
   * @returns GetSubPartnerOrderListResponse
   */
  async getSubPartnerOrderList(request: $_model.GetSubPartnerOrderListRequest): Promise<$_model.GetSubPartnerOrderListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getSubPartnerOrderListWithOptions(request, runtime);
  }

  /**
   * Queries the details of an intelligence group by group ID. The group ID is grouped by customer UID and can be queried from the intelligence list API.
   * 
   * @param request - IntelligenceDetailRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns IntelligenceDetailResponse
   */
  async intelligenceDetailWithOptions(request: $_model.IntelligenceDetailRequest, runtime: $dara.RuntimeOptions): Promise<$_model.IntelligenceDetailResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.groupId)) {
      body["GroupId"] = request.groupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "IntelligenceDetail",
      version: "2025-02-27",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.IntelligenceDetailResponse>(await this.callApi(params, req, runtime), new $_model.IntelligenceDetailResponse({}));
  }

  /**
   * Queries the details of an intelligence group by group ID. The group ID is grouped by customer UID and can be queried from the intelligence list API.
   * 
   * @param request - IntelligenceDetailRequest
   * @returns IntelligenceDetailResponse
   */
  async intelligenceDetail(request: $_model.IntelligenceDetailRequest): Promise<$_model.IntelligenceDetailResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.intelligenceDetailWithOptions(request, runtime);
  }

  /**
   * Submits batch feedback for intelligence groups.
   * 
   * @param request - IntelligenceFeedbackRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns IntelligenceFeedbackResponse
   */
  async intelligenceFeedbackWithOptions(request: $_model.IntelligenceFeedbackRequest, runtime: $dara.RuntimeOptions): Promise<$_model.IntelligenceFeedbackResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.feedbackInfo)) {
      body["FeedbackInfo"] = request.feedbackInfo;
    }

    if (!$dara.isNull(request.feedbackJson)) {
      body["FeedbackJson"] = request.feedbackJson;
    }

    if (!$dara.isNull(request.groupId)) {
      body["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.opportunityId)) {
      body["OpportunityId"] = request.opportunityId;
    }

    if (!$dara.isNull(request.opportunityName)) {
      body["OpportunityName"] = request.opportunityName;
    }

    if (!$dara.isNull(request.targetStatus)) {
      body["TargetStatus"] = request.targetStatus;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "IntelligenceFeedback",
      version: "2025-02-27",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.IntelligenceFeedbackResponse>(await this.callApi(params, req, runtime), new $_model.IntelligenceFeedbackResponse({}));
  }

  /**
   * Submits batch feedback for intelligence groups.
   * 
   * @param request - IntelligenceFeedbackRequest
   * @returns IntelligenceFeedbackResponse
   */
  async intelligenceFeedback(request: $_model.IntelligenceFeedbackRequest): Promise<$_model.IntelligenceFeedbackResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.intelligenceFeedbackWithOptions(request, runtime);
  }

  /**
   * Queries the intelligence records grouped by customer.
   * 
   * @param tmpReq - IntelligenceListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns IntelligenceListResponse
   */
  async intelligenceListWithOptions(tmpReq: $_model.IntelligenceListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.IntelligenceListResponse> {
    tmpReq.validate();
    let request = new $_model.IntelligenceListShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.intelligenceStatusList)) {
      request.intelligenceStatusListShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.intelligenceStatusList, "IntelligenceStatusList", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.accountName)) {
      body["AccountName"] = request.accountName;
    }

    if (!$dara.isNull(request.businessRelationType)) {
      body["BusinessRelationType"] = request.businessRelationType;
    }

    if (!$dara.isNull(request.customerName)) {
      body["CustomerName"] = request.customerName;
    }

    if (!$dara.isNull(request.employeeAccountName)) {
      body["EmployeeAccountName"] = request.employeeAccountName;
    }

    if (!$dara.isNull(request.followDaysMax)) {
      body["FollowDaysMax"] = request.followDaysMax;
    }

    if (!$dara.isNull(request.followDaysMin)) {
      body["FollowDaysMin"] = request.followDaysMin;
    }

    if (!$dara.isNull(request.gmtCreateEnd)) {
      body["GmtCreateEnd"] = request.gmtCreateEnd;
    }

    if (!$dara.isNull(request.gmtCreateStart)) {
      body["GmtCreateStart"] = request.gmtCreateStart;
    }

    if (!$dara.isNull(request.intelligenceName)) {
      body["IntelligenceName"] = request.intelligenceName;
    }

    if (!$dara.isNull(request.intelligenceStatusListShrink)) {
      body["IntelligenceStatusList"] = request.intelligenceStatusListShrink;
    }

    if (!$dara.isNull(request.orderDirection)) {
      body["OrderDirection"] = request.orderDirection;
    }

    if (!$dara.isNull(request.orderField)) {
      body["OrderField"] = request.orderField;
    }

    if (!$dara.isNull(request.pageNo)) {
      body["PageNo"] = request.pageNo;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["PageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "IntelligenceList",
      version: "2025-02-27",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.IntelligenceListResponse>(await this.callApi(params, req, runtime), new $_model.IntelligenceListResponse({}));
  }

  /**
   * Queries the intelligence records grouped by customer.
   * 
   * @param request - IntelligenceListRequest
   * @returns IntelligenceListResponse
   */
  async intelligenceList(request: $_model.IntelligenceListRequest): Promise<$_model.IntelligenceListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.intelligenceListWithOptions(request, runtime);
  }

  /**
   * Queries the processing records of a lead group by group ID. The records are sorted in descending order of feedback time.
   * 
   * @param request - IntelligenceProcessRecordsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns IntelligenceProcessRecordsResponse
   */
  async intelligenceProcessRecordsWithOptions(request: $_model.IntelligenceProcessRecordsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.IntelligenceProcessRecordsResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.groupId)) {
      body["GroupId"] = request.groupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "IntelligenceProcessRecords",
      version: "2025-02-27",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.IntelligenceProcessRecordsResponse>(await this.callApi(params, req, runtime), new $_model.IntelligenceProcessRecordsResponse({}));
  }

  /**
   * Queries the processing records of a lead group by group ID. The records are sorted in descending order of feedback time.
   * 
   * @param request - IntelligenceProcessRecordsRequest
   * @returns IntelligenceProcessRecordsResponse
   */
  async intelligenceProcessRecords(request: $_model.IntelligenceProcessRecordsRequest): Promise<$_model.IntelligenceProcessRecordsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.intelligenceProcessRecordsWithOptions(request, runtime);
  }

  /**
   * Queries the details of a lead based on the lead ID.
   * 
   * @param request - LeadsDetailRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns LeadsDetailResponse
   */
  async leadsDetailWithOptions(request: $_model.LeadsDetailRequest, runtime: $dara.RuntimeOptions): Promise<$_model.LeadsDetailResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.leadsId)) {
      body["LeadsId"] = request.leadsId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "LeadsDetail",
      version: "2025-02-27",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.LeadsDetailResponse>(await this.callApi(params, req, runtime), new $_model.LeadsDetailResponse({}));
  }

  /**
   * Queries the details of a lead based on the lead ID.
   * 
   * @param request - LeadsDetailRequest
   * @returns LeadsDetailResponse
   */
  async leadsDetail(request: $_model.LeadsDetailRequest): Promise<$_model.LeadsDetailResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.leadsDetailWithOptions(request, runtime);
  }

  /**
   * Queries the leads list with pagination. A master account can query all leads under the partner, while an employee account can only query leads assigned to that employee.
   * 
   * @param request - LeadsListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns LeadsListResponse
   */
  async leadsListWithOptions(request: $_model.LeadsListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.LeadsListResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.assignedEmpId)) {
      body["AssignedEmpId"] = request.assignedEmpId;
    }

    if (!$dara.isNull(request.businessRelationType)) {
      body["BusinessRelationType"] = request.businessRelationType;
    }

    if (!$dara.isNull(request.customerName)) {
      body["CustomerName"] = request.customerName;
    }

    if (!$dara.isNull(request.gmtCreateEnd)) {
      body["GmtCreateEnd"] = request.gmtCreateEnd;
    }

    if (!$dara.isNull(request.gmtCreateStart)) {
      body["GmtCreateStart"] = request.gmtCreateStart;
    }

    if (!$dara.isNull(request.gmtProtectionEndEnd)) {
      body["GmtProtectionEndEnd"] = request.gmtProtectionEndEnd;
    }

    if (!$dara.isNull(request.gmtProtectionEndStart)) {
      body["GmtProtectionEndStart"] = request.gmtProtectionEndStart;
    }

    if (!$dara.isNull(request.leadsName)) {
      body["LeadsName"] = request.leadsName;
    }

    if (!$dara.isNull(request.leadsStatus)) {
      body["LeadsStatus"] = request.leadsStatus;
    }

    if (!$dara.isNull(request.leadsTag)) {
      body["LeadsTag"] = request.leadsTag;
    }

    if (!$dara.isNull(request.orderDirection)) {
      body["OrderDirection"] = request.orderDirection;
    }

    if (!$dara.isNull(request.orderField)) {
      body["OrderField"] = request.orderField;
    }

    if (!$dara.isNull(request.pageNo)) {
      body["PageNo"] = request.pageNo;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["PageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "LeadsList",
      version: "2025-02-27",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.LeadsListResponse>(await this.callApi(params, req, runtime), new $_model.LeadsListResponse({}));
  }

  /**
   * Queries the leads list with pagination. A master account can query all leads under the partner, while an employee account can only query leads assigned to that employee.
   * 
   * @param request - LeadsListRequest
   * @returns LeadsListResponse
   */
  async leadsList(request: $_model.LeadsListRequest): Promise<$_model.LeadsListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.leadsListWithOptions(request, runtime);
  }

  /**
   * Queries the feedback records for a lead by lead ID, sorted in descending order by time.
   * 
   * @param request - LeadsProcessRecordsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns LeadsProcessRecordsResponse
   */
  async leadsProcessRecordsWithOptions(request: $_model.LeadsProcessRecordsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.LeadsProcessRecordsResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.leadsId)) {
      body["LeadsId"] = request.leadsId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "LeadsProcessRecords",
      version: "2025-02-27",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.LeadsProcessRecordsResponse>(await this.callApi(params, req, runtime), new $_model.LeadsProcessRecordsResponse({}));
  }

  /**
   * Queries the feedback records for a lead by lead ID, sorted in descending order by time.
   * 
   * @param request - LeadsProcessRecordsRequest
   * @returns LeadsProcessRecordsResponse
   */
  async leadsProcessRecords(request: $_model.LeadsProcessRecordsRequest): Promise<$_model.LeadsProcessRecordsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.leadsProcessRecordsWithOptions(request, runtime);
  }

  /**
   * Queries the registration records of a lead customer based on the lead ID.
   * 
   * @param request - LeadsReportRecordsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns LeadsReportRecordsResponse
   */
  async leadsReportRecordsWithOptions(request: $_model.LeadsReportRecordsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.LeadsReportRecordsResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.leadsId)) {
      body["LeadsId"] = request.leadsId;
    }

    if (!$dara.isNull(request.pageNo)) {
      body["PageNo"] = request.pageNo;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["PageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "LeadsReportRecords",
      version: "2025-02-27",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.LeadsReportRecordsResponse>(await this.callApi(params, req, runtime), new $_model.LeadsReportRecordsResponse({}));
  }

  /**
   * Queries the registration records of a lead customer based on the lead ID.
   * 
   * @param request - LeadsReportRecordsRequest
   * @returns LeadsReportRecordsResponse
   */
  async leadsReportRecords(request: $_model.LeadsReportRecordsRequest): Promise<$_model.LeadsReportRecordsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.leadsReportRecordsWithOptions(request, runtime);
  }

  /**
   * Submits lead feedback information.
   * 
   * @param request - LeadsSubmitFeedbackRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns LeadsSubmitFeedbackResponse
   */
  async leadsSubmitFeedbackWithOptions(request: $_model.LeadsSubmitFeedbackRequest, runtime: $dara.RuntimeOptions): Promise<$_model.LeadsSubmitFeedbackResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.feedbackInfo)) {
      body["FeedbackInfo"] = request.feedbackInfo;
    }

    if (!$dara.isNull(request.feedbackJson)) {
      body["FeedbackJson"] = request.feedbackJson;
    }

    if (!$dara.isNull(request.leadsId)) {
      body["LeadsId"] = request.leadsId;
    }

    if (!$dara.isNull(request.leadsStatus)) {
      body["LeadsStatus"] = request.leadsStatus;
    }

    if (!$dara.isNull(request.noIntentionReason)) {
      body["NoIntentionReason"] = request.noIntentionReason;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "LeadsSubmitFeedback",
      version: "2025-02-27",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.LeadsSubmitFeedbackResponse>(await this.callApi(params, req, runtime), new $_model.LeadsSubmitFeedbackResponse({}));
  }

  /**
   * Submits lead feedback information.
   * 
   * @param request - LeadsSubmitFeedbackRequest
   * @returns LeadsSubmitFeedbackResponse
   */
  async leadsSubmitFeedback(request: $_model.LeadsSubmitFeedbackRequest): Promise<$_model.LeadsSubmitFeedbackResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.leadsSubmitFeedbackWithOptions(request, runtime);
  }

  /**
   * Performs a paging query on outbound call records and returns information such as call records, call statuses, recording playback URLs, and automatic speech recognition (ASR) transcriptions. Data visibility is controlled based on the caller identity: the primary account can view all partner records, department administrators can view records of their department and sub-departments, and regular employees can view only their own records.
   * 
   * @param request - OutboundQueryRecordListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OutboundQueryRecordListResponse
   */
  async outboundQueryRecordListWithOptions(request: $_model.OutboundQueryRecordListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.OutboundQueryRecordListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.callStatus)) {
      query["CallStatus"] = request.callStatus;
    }

    if (!$dara.isNull(request.callTimeEnd)) {
      query["CallTimeEnd"] = request.callTimeEnd;
    }

    if (!$dara.isNull(request.callTimeStart)) {
      query["CallTimeStart"] = request.callTimeStart;
    }

    if (!$dara.isNull(request.callerName)) {
      query["CallerName"] = request.callerName;
    }

    if (!$dara.isNull(request.customerName)) {
      query["CustomerName"] = request.customerName;
    }

    if (!$dara.isNull(request.language)) {
      query["Language"] = request.language;
    }

    if (!$dara.isNull(request.leadName)) {
      query["LeadName"] = request.leadName;
    }

    if (!$dara.isNull(request.pageNum)) {
      query["PageNum"] = request.pageNum;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.phoneLast4)) {
      query["PhoneLast4"] = request.phoneLast4;
    }

    if (!$dara.isNull(request.sortField)) {
      query["SortField"] = request.sortField;
    }

    if (!$dara.isNull(request.sortOrder)) {
      query["SortOrder"] = request.sortOrder;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.viewPartnerUid)) {
      body["ViewPartnerUid"] = request.viewPartnerUid;
    }

    if (!$dara.isNull(request.viewRamUid)) {
      body["ViewRamUid"] = request.viewRamUid;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "OutboundQueryRecordList",
      version: "2025-02-27",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OutboundQueryRecordListResponse>(await this.callApi(params, req, runtime), new $_model.OutboundQueryRecordListResponse({}));
  }

  /**
   * Performs a paging query on outbound call records and returns information such as call records, call statuses, recording playback URLs, and automatic speech recognition (ASR) transcriptions. Data visibility is controlled based on the caller identity: the primary account can view all partner records, department administrators can view records of their department and sub-departments, and regular employees can view only their own records.
   * 
   * @param request - OutboundQueryRecordListRequest
   * @returns OutboundQueryRecordListResponse
   */
  async outboundQueryRecordList(request: $_model.OutboundQueryRecordListRequest): Promise<$_model.OutboundQueryRecordListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.outboundQueryRecordListWithOptions(request, runtime);
  }

  /**
   * Queries the details of a visit.
   * 
   * @param request - VisitDetailRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns VisitDetailResponse
   */
  async visitDetailWithOptions(request: $_model.VisitDetailRequest, runtime: $dara.RuntimeOptions): Promise<$_model.VisitDetailResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.visitId)) {
      body["VisitId"] = request.visitId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "VisitDetail",
      version: "2025-02-27",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.VisitDetailResponse>(await this.callApi(params, req, runtime), new $_model.VisitDetailResponse({}));
  }

  /**
   * Queries the details of a visit.
   * 
   * @param request - VisitDetailRequest
   * @returns VisitDetailResponse
   */
  async visitDetail(request: $_model.VisitDetailRequest): Promise<$_model.VisitDetailResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.visitDetailWithOptions(request, runtime);
  }

  /**
   * Performs a paged query on the visit list with paging support.
   * 
   * @param request - VisitListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns VisitListResponse
   */
  async visitListWithOptions(request: $_model.VisitListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.VisitListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.creatorName)) {
      query["CreatorName"] = request.creatorName;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.customerName)) {
      body["CustomerName"] = request.customerName;
    }

    if (!$dara.isNull(request.customerUid)) {
      body["CustomerUid"] = request.customerUid;
    }

    if (!$dara.isNull(request.pageNum)) {
      body["PageNum"] = request.pageNum;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.status)) {
      body["Status"] = request.status;
    }

    if (!$dara.isNull(request.visitBeginDate)) {
      body["VisitBeginDate"] = request.visitBeginDate;
    }

    if (!$dara.isNull(request.visitEndDate)) {
      body["VisitEndDate"] = request.visitEndDate;
    }

    if (!$dara.isNull(request.visitId)) {
      body["VisitId"] = request.visitId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "VisitList",
      version: "2025-02-27",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.VisitListResponse>(await this.callApi(params, req, runtime), new $_model.VisitListResponse({}));
  }

  /**
   * Performs a paged query on the visit list with paging support.
   * 
   * @param request - VisitListRequest
   * @returns VisitListResponse
   */
  async visitList(request: $_model.VisitListRequest): Promise<$_model.VisitListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.visitListWithOptions(request, runtime);
  }

}
