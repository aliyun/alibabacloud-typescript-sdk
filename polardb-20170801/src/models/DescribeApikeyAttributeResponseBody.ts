// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeApikeyAttributeResponseBodyItemsConsumer extends $dara.Model {
  /**
   * @remarks
   * The API key.
   * 
   * @example
   * 6c4b1f0317cd4fd7a5b446d3503d**
   */
  apiKey?: string;
  /**
   * @remarks
   * The total quota of the current API key, in points. This parameter is not returned if the API key does not have an independent quota or the quota cannot be queried.
   * 
   * @example
   * 12345
   */
  budgetLimit?: number;
  /**
   * @remarks
   * The remaining quota of the current API key, in points. The remaining quota is calculated by subtracting the used quota from the total quota, with a minimum value of 0. This parameter is not returned if any quota is unknown.
   * 
   * @example
   * 12074
   */
  budgetRemaining?: number;
  /**
   * @remarks
   * The used quota of the current API key, in points. Quota control takes effect asynchronously, so the used quota may exceed the total quota. This parameter is not returned if the quota cannot be queried.
   * 
   * @example
   * 271
   */
  budgetUsed?: number;
  /**
   * @remarks
   * The ID of the consumer group.
   * 
   * @example
   * cg-bq6rcdjp02vt
   */
  consumerGroupId?: string;
  /**
   * @remarks
   * The consumer ID.
   * 
   * @example
   * c-71qh3pscbd3i
   */
  consumerId?: string;
  /**
   * @remarks
   * The tag of the consumer.
   * 
   * @example
   * test
   */
  consumerTag?: string;
  /**
   * @remarks
   * The time when the consumer was created. The time follows the ISO 8601 standard in the YYYY-MM-DDTHH:mm:ssZ format. The time is displayed in UTC.
   * 
   * @example
   * 2021-07-18T07:32:30Z
   */
  createTime?: string;
  /**
   * @remarks
   * The expiration time of the prepaid API key. The time follows the ISO 8601 standard and includes the time zone. This parameter is not returned if the expiration time is not set or cannot be queried.
   * 
   * @example
   * 2026-12-21T09:42:13Z
   */
  expireTime?: string;
  /**
   * @remarks
   * The gateway instance ID.
   * 
   * @example
   * pg-2ze5n62ef4s165***
   */
  gwClusterId?: string;
  /**
   * @remarks
   * The time when the consumer was last updated. The time follows the ISO 8601 standard in the YYYY-MM-DDTHH:mm:ssZ format. The time is displayed in UTC.
   * 
   * @example
   * 2026-04-10T01:48:25Z
   */
  modifyTime?: string;
  /**
   * @remarks
   * The name of the consumer.
   * 
   * @example
   * test
   */
  name?: string;
  /**
   * @remarks
   * The status of the consumer.
   * 
   * @example
   * Enabled
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      apiKey: 'ApiKey',
      budgetLimit: 'BudgetLimit',
      budgetRemaining: 'BudgetRemaining',
      budgetUsed: 'BudgetUsed',
      consumerGroupId: 'ConsumerGroupId',
      consumerId: 'ConsumerId',
      consumerTag: 'ConsumerTag',
      createTime: 'CreateTime',
      expireTime: 'ExpireTime',
      gwClusterId: 'GwClusterId',
      modifyTime: 'ModifyTime',
      name: 'Name',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      apiKey: 'string',
      budgetLimit: 'number',
      budgetRemaining: 'number',
      budgetUsed: 'number',
      consumerGroupId: 'string',
      consumerId: 'string',
      consumerTag: 'string',
      createTime: 'string',
      expireTime: 'string',
      gwClusterId: 'string',
      modifyTime: 'string',
      name: 'string',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeApikeyAttributeResponseBodyItemsUsageStatistics extends $dara.Model {
  /**
   * @remarks
   * The dimension reference ID, which is the consumer ID.
   * 
   * @example
   * c-xxxxxx
   */
  dimensionRefId?: string;
  /**
   * @remarks
   * The statistical dimension, which is typically Consumer.
   * 
   * @example
   * Consumer
   */
  dimensionType?: string;
  /**
   * @remarks
   * The gateway instance ID.
   * 
   * @example
   * pg-bp1ln7w98yrhzz7i2
   */
  gwClusterId?: string;
  /**
   * @remarks
   * The number of cached tokens in the current month.
   * 
   * @example
   * 10
   */
  monthlyCacheToken?: string;
  /**
   * @remarks
   * The number of consumed points in the current month.
   * 
   * @example
   * 10
   */
  monthlyCostPoints?: string;
  /**
   * @remarks
   * The number of input tokens in the current month.
   * 
   * @example
   * 10
   */
  monthlyInputToken?: string;
  /**
   * @remarks
   * The number of output tokens in the current month.
   * 
   * @example
   * 10
   */
  monthlyOutputToken?: string;
  /**
   * @remarks
   * The number of tokens in the current month.
   * 
   * @example
   * 10
   */
  monthlyToken?: string;
  /**
   * @remarks
   * The total number of cached tokens.
   * 
   * @example
   * 10
   */
  totalCacheToken?: string;
  /**
   * @remarks
   * The total number of consumed points.
   * 
   * @example
   * 10
   */
  totalCostPoints?: string;
  /**
   * @remarks
   * The total number of input tokens.
   * 
   * @example
   * 10
   */
  totalInputToken?: string;
  /**
   * @remarks
   * The total number of output tokens.
   * 
   * @example
   * 10
   */
  totalOutputToken?: string;
  /**
   * @remarks
   * The total number of tokens.
   * 
   * @example
   * 10
   */
  totalToken?: string;
  static names(): { [key: string]: string } {
    return {
      dimensionRefId: 'DimensionRefId',
      dimensionType: 'DimensionType',
      gwClusterId: 'GwClusterId',
      monthlyCacheToken: 'MonthlyCacheToken',
      monthlyCostPoints: 'MonthlyCostPoints',
      monthlyInputToken: 'MonthlyInputToken',
      monthlyOutputToken: 'MonthlyOutputToken',
      monthlyToken: 'MonthlyToken',
      totalCacheToken: 'TotalCacheToken',
      totalCostPoints: 'TotalCostPoints',
      totalInputToken: 'TotalInputToken',
      totalOutputToken: 'TotalOutputToken',
      totalToken: 'TotalToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dimensionRefId: 'string',
      dimensionType: 'string',
      gwClusterId: 'string',
      monthlyCacheToken: 'string',
      monthlyCostPoints: 'string',
      monthlyInputToken: 'string',
      monthlyOutputToken: 'string',
      monthlyToken: 'string',
      totalCacheToken: 'string',
      totalCostPoints: 'string',
      totalInputToken: 'string',
      totalOutputToken: 'string',
      totalToken: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeApikeyAttributeResponseBodyItems extends $dara.Model {
  /**
   * @remarks
   * The consumer information.
   * 
   * @example
   * {"consumerId":"c-2ze3x6i1d7g5rto28","gwClusterId":"pg-example","name":"campaign-user-1","consumerGroupId":"cg-example","consumerTag":"campaign-user-1","apiKey":"sk-****","status":"Active","gmtCreated":"2026-12-15 10:00:00","gmtModified":"2026-12-15 10:00:00","expireTime":"2026-12-21T09:42:13Z","budgetLimit":12345,"budgetUsed":271,"budgetRemaining":12074}
   */
  consumer?: DescribeApikeyAttributeResponseBodyItemsConsumer;
  /**
   * @remarks
   * The usage statistics records of the consumer.
   * 
   * @example
   * [{"gwClusterId":"pg-example","dimensionType":"Consumer","dimensionRefId":"c-2ze3x6i1d7g5rto28","totalInputToken":"1200","totalOutputToken":"300","totalCacheToken":"0","totalCostPoints":"271","monthlyInputToken":"1200","monthlyOutputToken":"300","monthlyCacheToken":"0","monthlyCostPoints":"271","totalToken":"1500","monthlyToken":"1500"}]
   */
  usageStatistics?: DescribeApikeyAttributeResponseBodyItemsUsageStatistics[];
  static names(): { [key: string]: string } {
    return {
      consumer: 'Consumer',
      usageStatistics: 'UsageStatistics',
    };
  }

  static types(): { [key: string]: any } {
    return {
      consumer: DescribeApikeyAttributeResponseBodyItemsConsumer,
      usageStatistics: { 'type': 'array', 'itemType': DescribeApikeyAttributeResponseBodyItemsUsageStatistics },
    };
  }

  validate() {
    if(this.consumer && typeof (this.consumer as any).validate === 'function') {
      (this.consumer as any).validate();
    }
    if(Array.isArray(this.usageStatistics)) {
      $dara.Model.validateArray(this.usageStatistics);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeApikeyAttributeResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of consumer objects.
   * 
   * @example
   * [{"consumer":{"consumerId":"c-2ze3x6i1d7g5rto28","gwClusterId":"pg-example","name":"campaign-user-1","consumerGroupId":"cg-example","consumerTag":"campaign-user-1","apiKey":"sk-****","status":"Active","gmtCreated":"2026-12-15 10:00:00","gmtModified":"2026-12-15 10:00:00","expireTime":"2026-12-21T09:42:13Z","budgetLimit":12345,"budgetUsed":271,"budgetRemaining":12074},"usageStatistics":[{"gwClusterId":"pg-example","dimensionType":"Consumer","dimensionRefId":"c-2ze3x6i1d7g5rto28","totalInputToken":"1200","totalOutputToken":"300","totalCacheToken":"0","totalCostPoints":"271","monthlyInputToken":"1200","monthlyOutputToken":"300","monthlyCacheToken":"0","monthlyCostPoints":"271","totalToken":"1500","monthlyToken":"1500"}]}]
   */
  items?: DescribeApikeyAttributeResponseBodyItems[];
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * F3322AFE-083E-4D77-A074-421301******
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      items: 'Items',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      items: { 'type': 'array', 'itemType': DescribeApikeyAttributeResponseBodyItems },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.items)) {
      $dara.Model.validateArray(this.items);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

