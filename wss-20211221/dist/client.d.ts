import * as $dara from '@darabonba/typescript';
import OpenApi from '@alicloud/openapi-core';
import { $OpenApiUtil } from '@alicloud/openapi-core';
import * as $_model from './models/model';
export * from './models/model';
export default class Client extends OpenApi {
    constructor(config: $OpenApiUtil.Config);
    getEndpoint(productId: string, regionId: string, endpointRule: string, network: string, suffix: string, endpointMap: {
        [key: string]: string;
    }, endpoint: string): string;
    /**
     * Places, renews, or modifies orders for specific products such as the monthly duration package of Wuying Workspace Enterprise Edition.
     *
     * @remarks
     * <props="china">Before you call this operation, make sure that you fully understand the billing methods and [pricing](https://www.aliyun.com/price/product?#/gws/detail/gws) of Wuying Workspace.
     * <props="intl">Before you call this operation, make sure that you fully understand the billing methods and [pricing](https://www.alibabacloud.com/zh/product/cloud-desktop?#J_8623712560) of Wuying Workspace.
     * If automatic payment is not specified, this operation does not process the payment. You must use the order ID returned by this operation to construct a payment URL and complete the payment. The order takes effect and resources are provisioned only after the payment is completed.
     *
     * @param tmpReq - CreateMultiOrderRequest
     * @param runtime - runtime options for this request RuntimeOptions
     * @returns CreateMultiOrderResponse
     */
    createMultiOrderWithOptions(tmpReq: $_model.CreateMultiOrderRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateMultiOrderResponse>;
    /**
     * Places, renews, or modifies orders for specific products such as the monthly duration package of Wuying Workspace Enterprise Edition.
     *
     * @remarks
     * <props="china">Before you call this operation, make sure that you fully understand the billing methods and [pricing](https://www.aliyun.com/price/product?#/gws/detail/gws) of Wuying Workspace.
     * <props="intl">Before you call this operation, make sure that you fully understand the billing methods and [pricing](https://www.alibabacloud.com/zh/product/cloud-desktop?#J_8623712560) of Wuying Workspace.
     * If automatic payment is not specified, this operation does not process the payment. You must use the order ID returned by this operation to construct a payment URL and complete the payment. The order takes effect and resources are provisioned only after the payment is completed.
     *
     * @param request - CreateMultiOrderRequest
     * @returns CreateMultiOrderResponse
     */
    createMultiOrder(request: $_model.CreateMultiOrderRequest): Promise<$_model.CreateMultiOrderResponse>;
    /**
     * Performs a paging query for AI model invocation records that meet specified conditions.
     *
     * @remarks
     * ## Request description
     * - This operation performs a paging query for AI model invocation details of a specified business edition, region, and time range under the current Alibaba Cloud account.
     * - You can filter the results by model invocation request ID, requested model, and user ID.
     * - Paging query results are returned in descending order of invocation time.
     * - By default, the operation queries data from 00:00:00 of the current day in UTC+8 to the current time. The query time range cannot exceed 30 days and cannot be earlier than three calendar months before the current time.
     * - The caller can only query data of the primary account to which the current caller identity belongs. You cannot specify other accounts.
     * - The product of `PageNumber` and `PageSize` cannot exceed 1,000,000.
     * - If `BizType` is not specified, the default value is Enterprise Edition.
     * - If `GatewayRegion` is not specified, the default value is Shanghai for the China site and Singapore for the international site.
     *
     * @param request - DescribeAICallDetailsRequest
     * @param runtime - runtime options for this request RuntimeOptions
     * @returns DescribeAICallDetailsResponse
     */
    describeAICallDetailsWithOptions(request: $_model.DescribeAICallDetailsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeAICallDetailsResponse>;
    /**
     * Performs a paging query for AI model invocation records that meet specified conditions.
     *
     * @remarks
     * ## Request description
     * - This operation performs a paging query for AI model invocation details of a specified business edition, region, and time range under the current Alibaba Cloud account.
     * - You can filter the results by model invocation request ID, requested model, and user ID.
     * - Paging query results are returned in descending order of invocation time.
     * - By default, the operation queries data from 00:00:00 of the current day in UTC+8 to the current time. The query time range cannot exceed 30 days and cannot be earlier than three calendar months before the current time.
     * - The caller can only query data of the primary account to which the current caller identity belongs. You cannot specify other accounts.
     * - The product of `PageNumber` and `PageSize` cannot exceed 1,000,000.
     * - If `BizType` is not specified, the default value is Enterprise Edition.
     * - If `GatewayRegion` is not specified, the default value is Shanghai for the China site and Singapore for the international site.
     *
     * @param request - DescribeAICallDetailsRequest
     * @returns DescribeAICallDetailsResponse
     */
    describeAICallDetails(request: $_model.DescribeAICallDetailsRequest): Promise<$_model.DescribeAICallDetailsResponse>;
    /**
     * Queries the list of agents and usage summary information for the current user.
     *
     * @remarks
     * ## Request description
     * - **Paging support**: Paging is implemented by using the `NextToken` and `MaxResults` parameters. For the first request, set `NextToken` to an empty string.
     * - **Filter conditions**: You can use the `AgentType` and `AgentIds` parameters to filter the returned list of agents.
     * - **Status filtering**: You can use the `Status` parameter to filter agents by status. Valid values: 0 (deleted) and 1 (active).
     * - **Sorting**: By default, the results are sorted in ascending order by `id`.
     * - **Additional parameters for the anonymous version**: The `FillInstance` parameter is used to automatically populate the bound JVS_COPILOT AgentId for the current logged-on user.
     *
     * @param request - DescribeCreditPackageAgentsRequest
     * @param runtime - runtime options for this request RuntimeOptions
     * @returns DescribeCreditPackageAgentsResponse
     */
    describeCreditPackageAgentsWithOptions(request: $_model.DescribeCreditPackageAgentsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeCreditPackageAgentsResponse>;
    /**
     * Queries the list of agents and usage summary information for the current user.
     *
     * @remarks
     * ## Request description
     * - **Paging support**: Paging is implemented by using the `NextToken` and `MaxResults` parameters. For the first request, set `NextToken` to an empty string.
     * - **Filter conditions**: You can use the `AgentType` and `AgentIds` parameters to filter the returned list of agents.
     * - **Status filtering**: You can use the `Status` parameter to filter agents by status. Valid values: 0 (deleted) and 1 (active).
     * - **Sorting**: By default, the results are sorted in ascending order by `id`.
     * - **Additional parameters for the anonymous version**: The `FillInstance` parameter is used to automatically populate the bound JVS_COPILOT AgentId for the current logged-on user.
     *
     * @param request - DescribeCreditPackageAgentsRequest
     * @returns DescribeCreditPackageAgentsResponse
     */
    describeCreditPackageAgents(request: $_model.DescribeCreditPackageAgentsRequest): Promise<$_model.DescribeCreditPackageAgentsResponse>;
    /**
     * Queries the credit usage of users, credit packages, or agents by specified dimension.
     *
     * @remarks
     * ## Request description
     * This API queries credit usage details based on the dimension specified by `UsageType` (User, CreditPackage, Agent, or EndUser). The response includes the total amount, remaining amount, and used amount of the current credit package, hourly consumption samples, alert thresholds, and periodic quotas.
     * - **User**: The user dimension. Returns the total used amount and remaining amount of all active credit packages for the current user.
     * - **CreditPackage**: The credit package dimension. Returns the total amount, remaining amount, and consumption samples of the specified credit package instance.
     * - **Agent**: The agent dimension. Returns the cumulative used amount, current period used amount, quota, and alerts for the specified agent.
     * - **EndUser**: The Wuying user dimension. Returns the shared credit usage, pay-as-you-go credit usage, and total credit usage for the current period of the Wuying user.
     * **Note**:
     * - The `InstanceIds` parameter can be omitted when `UsageType=User`. Pass the credit package instance ID when `UsageType=CreditPackage`, the `AgentId` when `UsageType=Agent`, and the `WyId` when `UsageType=EndUser`.
     * - Anonymous requests support the `FillInstance` parameter. If `InstanceIds` is not explicitly passed and `FillInstance=true`, the server automatically fills in the bound `JVS_COPILOT` AgentId based on the currently logged-in `wyId`.
     * - Time window constants: The statistical window for `dayUsedCredit` is `now - ONE_DAY_MILLIS`, and the statistical window for `weekUsedCredit` is `now - ONE_WEEK_MILLIS`.
     * - The consumption samples in `currentCreditConsumeList` are aggregated by hour and may have an asynchronous synchronization delay of up to 5 minutes.
     *
     * @param request - DescribeCreditUsageInfoRequest
     * @param runtime - runtime options for this request RuntimeOptions
     * @returns DescribeCreditUsageInfoResponse
     */
    describeCreditUsageInfoWithOptions(request: $_model.DescribeCreditUsageInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeCreditUsageInfoResponse>;
    /**
     * Queries the credit usage of users, credit packages, or agents by specified dimension.
     *
     * @remarks
     * ## Request description
     * This API queries credit usage details based on the dimension specified by `UsageType` (User, CreditPackage, Agent, or EndUser). The response includes the total amount, remaining amount, and used amount of the current credit package, hourly consumption samples, alert thresholds, and periodic quotas.
     * - **User**: The user dimension. Returns the total used amount and remaining amount of all active credit packages for the current user.
     * - **CreditPackage**: The credit package dimension. Returns the total amount, remaining amount, and consumption samples of the specified credit package instance.
     * - **Agent**: The agent dimension. Returns the cumulative used amount, current period used amount, quota, and alerts for the specified agent.
     * - **EndUser**: The Wuying user dimension. Returns the shared credit usage, pay-as-you-go credit usage, and total credit usage for the current period of the Wuying user.
     * **Note**:
     * - The `InstanceIds` parameter can be omitted when `UsageType=User`. Pass the credit package instance ID when `UsageType=CreditPackage`, the `AgentId` when `UsageType=Agent`, and the `WyId` when `UsageType=EndUser`.
     * - Anonymous requests support the `FillInstance` parameter. If `InstanceIds` is not explicitly passed and `FillInstance=true`, the server automatically fills in the bound `JVS_COPILOT` AgentId based on the currently logged-in `wyId`.
     * - Time window constants: The statistical window for `dayUsedCredit` is `now - ONE_DAY_MILLIS`, and the statistical window for `weekUsedCredit` is `now - ONE_WEEK_MILLIS`.
     * - The consumption samples in `currentCreditConsumeList` are aggregated by hour and may have an asynchronous synchronization delay of up to 5 minutes.
     *
     * @param request - DescribeCreditUsageInfoRequest
     * @returns DescribeCreditUsageInfoResponse
     */
    describeCreditUsageInfo(request: $_model.DescribeCreditUsageInfoRequest): Promise<$_model.DescribeCreditUsageInfoResponse>;
    /**
     * Retrieves statistics on resource deductions and usage under specified conditions.
     *
     * @remarks
     * ## Request description
     * - This operation supports the GET and POST methods.
     * - The periods parameter is in JSON array format. Each element is a PeriodParam object that contains the periodUnit and baseTime fields.
     * - The resourceTypes parameter is in JSON array format and contains multiple resource type strings.
     * - The startTime and endTime parameters are in timestamp format and specify the time range for the query.
     * - The pagination parameters include nextToken, maxResults, pageNo, and pageSize, which are used to control the number of returned results and pagination.
     * - If the resourceTypes parameter contains invalid values or the JSON parsing of the periods parameter fails, a SalesClientException is thrown.
     *
     * @param request - DescribeDeductionStatisticRequest
     * @param runtime - runtime options for this request RuntimeOptions
     * @returns DescribeDeductionStatisticResponse
     */
    describeDeductionStatisticWithOptions(request: $_model.DescribeDeductionStatisticRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeDeductionStatisticResponse>;
    /**
     * Retrieves statistics on resource deductions and usage under specified conditions.
     *
     * @remarks
     * ## Request description
     * - This operation supports the GET and POST methods.
     * - The periods parameter is in JSON array format. Each element is a PeriodParam object that contains the periodUnit and baseTime fields.
     * - The resourceTypes parameter is in JSON array format and contains multiple resource type strings.
     * - The startTime and endTime parameters are in timestamp format and specify the time range for the query.
     * - The pagination parameters include nextToken, maxResults, pageNo, and pageSize, which are used to control the number of returned results and pagination.
     * - If the resourceTypes parameter contains invalid values or the JSON parsing of the periods parameter fails, a SalesClientException is thrown.
     *
     * @param request - DescribeDeductionStatisticRequest
     * @returns DescribeDeductionStatisticResponse
     */
    describeDeductionStatistic(request: $_model.DescribeDeductionStatisticRequest): Promise<$_model.DescribeDeductionStatisticResponse>;
    /**
     * Queries logistics address information.
     *
     * @param runtime - runtime options for this request RuntimeOptions
     * @returns DescribeDeliveryAddressResponse
     */
    describeDeliveryAddressWithOptions(runtime: $dara.RuntimeOptions): Promise<$_model.DescribeDeliveryAddressResponse>;
    /**
     * Queries logistics address information.
     * @returns DescribeDeliveryAddressResponse
     */
    describeDeliveryAddress(): Promise<$_model.DescribeDeliveryAddressResponse>;
    /**
     * Queries the information about deduction groups.
     *
     * @remarks
     * <props="china">Before you call this operation, make sure that you fully understand the billing methods and [pricing](https://www.aliyun.com/price/product?#/gws/detail/gws) of Wuying.
     *
     * @param request - DescribeGroupsRequest
     * @param runtime - runtime options for this request RuntimeOptions
     * @returns DescribeGroupsResponse
     */
    describeGroupsWithOptions(request: $_model.DescribeGroupsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeGroupsResponse>;
    /**
     * Queries the information about deduction groups.
     *
     * @remarks
     * <props="china">Before you call this operation, make sure that you fully understand the billing methods and [pricing](https://www.aliyun.com/price/product?#/gws/detail/gws) of Wuying.
     *
     * @param request - DescribeGroupsRequest
     * @returns DescribeGroupsResponse
     */
    describeGroups(request: $_model.DescribeGroupsRequest): Promise<$_model.DescribeGroupsResponse>;
    /**
     * Queries the renewal methods.
     *
     * @remarks
     * Filters instances by resource type, instance, and region, and performs a paging query for the auto-renewal status.
     *
     * @param request - DescribeInstanceAutoRenewalAttributeRequest
     * @param runtime - runtime options for this request RuntimeOptions
     * @returns DescribeInstanceAutoRenewalAttributeResponse
     */
    describeInstanceAutoRenewalAttributeWithOptions(request: $_model.DescribeInstanceAutoRenewalAttributeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeInstanceAutoRenewalAttributeResponse>;
    /**
     * Queries the renewal methods.
     *
     * @remarks
     * Filters instances by resource type, instance, and region, and performs a paging query for the auto-renewal status.
     *
     * @param request - DescribeInstanceAutoRenewalAttributeRequest
     * @returns DescribeInstanceAutoRenewalAttributeResponse
     */
    describeInstanceAutoRenewalAttribute(request: $_model.DescribeInstanceAutoRenewalAttributeRequest): Promise<$_model.DescribeInstanceAutoRenewalAttributeResponse>;
    /**
     * Queries sold instances and their quotas and property by page based on the resource type, instance ID, business resource ID, and status.
     *
     * @remarks
     * Queries sold instances and their quotas and property by page based on the resource type, instance ID, business resource ID, and status.
     *
     * @param request - DescribeInstancesRequest
     * @param runtime - runtime options for this request RuntimeOptions
     * @returns DescribeInstancesResponse
     */
    describeInstancesWithOptions(request: $_model.DescribeInstancesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeInstancesResponse>;
    /**
     * Queries sold instances and their quotas and property by page based on the resource type, instance ID, business resource ID, and status.
     *
     * @remarks
     * Queries sold instances and their quotas and property by page based on the resource type, instance ID, business resource ID, and status.
     *
     * @param request - DescribeInstancesRequest
     * @returns DescribeInstancesResponse
     */
    describeInstances(request: $_model.DescribeInstancesRequest): Promise<$_model.DescribeInstancesResponse>;
    /**
     * Queries the prices of Wuying Workspace products for order types such as new purchases, renewals, configuration changes, and unsubscriptions.
     *
     * @remarks
     * <props="china">Before you call this operation, make sure that you fully understand the billing methods and [pricing](https://www.aliyun.com/price/product?#/gws/detail/gws) of Wuying Workspace.
     *
     * @param request - DescribeMultiPriceRequest
     * @param runtime - runtime options for this request RuntimeOptions
     * @returns DescribeMultiPriceResponse
     */
    describeMultiPriceWithOptions(request: $_model.DescribeMultiPriceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeMultiPriceResponse>;
    /**
     * Queries the prices of Wuying Workspace products for order types such as new purchases, renewals, configuration changes, and unsubscriptions.
     *
     * @remarks
     * <props="china">Before you call this operation, make sure that you fully understand the billing methods and [pricing](https://www.aliyun.com/price/product?#/gws/detail/gws) of Wuying Workspace.
     *
     * @param request - DescribeMultiPriceRequest
     * @returns DescribeMultiPriceResponse
     */
    describeMultiPrice(request: $_model.DescribeMultiPriceRequest): Promise<$_model.DescribeMultiPriceResponse>;
    /**
     * Queries the deduction details of core-hour packages.
     *
     * @param request - DescribePackageDeductionsRequest
     * @param runtime - runtime options for this request RuntimeOptions
     * @returns DescribePackageDeductionsResponse
     */
    describePackageDeductionsWithOptions(request: $_model.DescribePackageDeductionsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribePackageDeductionsResponse>;
    /**
     * Queries the deduction details of core-hour packages.
     *
     * @param request - DescribePackageDeductionsRequest
     * @returns DescribePackageDeductionsResponse
     */
    describePackageDeductions(request: $_model.DescribePackageDeductionsRequest): Promise<$_model.DescribePackageDeductionsResponse>;
    /**
     * Queries AI credit deductions.
     *
     * @remarks
     * ## Request description
     * - This operation supports the GET and POST methods.
     * - The `periods` parameter is in JSON array format. Each element is a `PeriodParam` object that contains the `periodUnit` and `baseTime` fields.
     * - The `resourceTypes` parameter is in JSON array format and contains multiple resource type strings.
     * - The `startTime` and `endTime` parameters are in timestamp format and specify the time range for the query.
     * - The pagination parameters include `nextToken`, `maxResults`, `pageNo`, and `pageSize`, which are used to control the number of returned results and pagination.
     * - If the `resourceTypes` parameter contains invalid values or the JSON parsing of the `periods` parameter fails, a `SalesClientException` is thrown.
     *
     * @param request - DescribeRunIdDeductionsRequest
     * @param runtime - runtime options for this request RuntimeOptions
     * @returns DescribeRunIdDeductionsResponse
     */
    describeRunIdDeductionsWithOptions(request: $_model.DescribeRunIdDeductionsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeRunIdDeductionsResponse>;
    /**
     * Queries AI credit deductions.
     *
     * @remarks
     * ## Request description
     * - This operation supports the GET and POST methods.
     * - The `periods` parameter is in JSON array format. Each element is a `PeriodParam` object that contains the `periodUnit` and `baseTime` fields.
     * - The `resourceTypes` parameter is in JSON array format and contains multiple resource type strings.
     * - The `startTime` and `endTime` parameters are in timestamp format and specify the time range for the query.
     * - The pagination parameters include `nextToken`, `maxResults`, `pageNo`, and `pageSize`, which are used to control the number of returned results and pagination.
     * - If the `resourceTypes` parameter contains invalid values or the JSON parsing of the `periods` parameter fails, a `SalesClientException` is thrown.
     *
     * @param request - DescribeRunIdDeductionsRequest
     * @returns DescribeRunIdDeductionsResponse
     */
    describeRunIdDeductions(request: $_model.DescribeRunIdDeductionsRequest): Promise<$_model.DescribeRunIdDeductionsResponse>;
    /**
     * Modifies the attributes of an instance.
     *
     * @param request - ModifyInstancePropertiesRequest
     * @param runtime - runtime options for this request RuntimeOptions
     * @returns ModifyInstancePropertiesResponse
     */
    modifyInstancePropertiesWithOptions(request: $_model.ModifyInstancePropertiesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyInstancePropertiesResponse>;
    /**
     * Modifies the attributes of an instance.
     *
     * @param request - ModifyInstancePropertiesRequest
     * @returns ModifyInstancePropertiesResponse
     */
    modifyInstanceProperties(request: $_model.ModifyInstancePropertiesRequest): Promise<$_model.ModifyInstancePropertiesResponse>;
    /**
     * Sets the credit quota for specified agents.
     *
     * @remarks
     * ## Request description
     * You can use this API to set the credit quota for agents of a specific type. Batch configuration for multiple agents is supported.
     * ### Precautions
     * - The AgentType parameter specifies the type of agent for which you want to set the quota, such as JVSClaw or OpenClaw.
     * - The AgentIds parameter is an array that can contain up to 100 agent IDs.
     * - The CreditQuota parameter specifies the credit quota for each agent.
     * ### Examples
     *
     * @param request - SetAgentCreditQuotaRequest
     * @param runtime - runtime options for this request RuntimeOptions
     * @returns SetAgentCreditQuotaResponse
     */
    setAgentCreditQuotaWithOptions(request: $_model.SetAgentCreditQuotaRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SetAgentCreditQuotaResponse>;
    /**
     * Sets the credit quota for specified agents.
     *
     * @remarks
     * ## Request description
     * You can use this API to set the credit quota for agents of a specific type. Batch configuration for multiple agents is supported.
     * ### Precautions
     * - The AgentType parameter specifies the type of agent for which you want to set the quota, such as JVSClaw or OpenClaw.
     * - The AgentIds parameter is an array that can contain up to 100 agent IDs.
     * - The CreditQuota parameter specifies the credit quota for each agent.
     * ### Examples
     *
     * @param request - SetAgentCreditQuotaRequest
     * @returns SetAgentCreditQuotaResponse
     */
    setAgentCreditQuota(request: $_model.SetAgentCreditQuotaRequest): Promise<$_model.SetAgentCreditQuotaResponse>;
}
