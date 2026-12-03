// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeOpEntitiesResponseBodyOpEntities extends $dara.Model {
  /**
   * @remarks
   * The operation object.
   * 
   * @example
   * 203.***.***.132
   */
  entityObject?: string;
  /**
   * @remarks
   * The type of the operation object. Valid values:
   * 
   * - **1**: IP Address of Anti-DDoS Proxy instance
   * - **2**: Anti-DDoS Pro and Anti-DDoS Premium mitigation plan
   * - **3**: ECS instance
   * - **4**: full logs
   * 
   * @example
   * 1
   */
  entityType?: number;
  /**
   * @remarks
   * The time when the operation was performed. This value is a UNIX timestamp. Unit: milliseconds.
   * 
   * @example
   * 1584451769000
   */
  gmtCreate?: number;
  /**
   * @remarks
   * The Alibaba Cloud account ID that performed the operation.
   * 
   * @example
   * 128965410602****
   */
  opAccount?: string;
  /**
   * @remarks
   * The type of the operation. Valid values:
   * - **1**: Settings for the burstable protection bandwidth.
   * - **5**: Offset with an anti-DDoS mitigation plan.
   * - **8**: Change an ECS IP address.
   * - **9**: Unblock (deactivation of blackhole filtering).
   * - **10**: Settings for near-origin traffic diversion.
   * - **11**: Clear full logs.
   * - **12**: Downgrade instance specifications. This indicates that the burstable protection bandwidth is reduced when the instance expires or the account has an overdue payment.
   * - **13**: Recover instance specifications. This indicates that the burstable protection bandwidth is recovered when the instance renewal is completed or the overdue payment is settled.
   * 
   * @example
   * 9
   */
  opAction?: number;
  /**
   * @remarks
   * The description of the operation, expressed as a JSON format character string with the following structure:
   * 
   * - **newEntity**: String. The parameters after the operation.
   * - **oldEntity**: String. The parameters before the operation.
   * 
   * Both **newEntity** and **oldEntity** are expressed as JSON format character strings. The operation parameters vary based on the operation type (**OpAction**).
   * 
   * When **OpAction** is **1**, **12**, or **13**, the operation parameters have the following structure:
   * - **elasticBandwidth**: Integer. The burstable protection bandwidth. Unit: Gbit/s.
   * 
   *     Example: `{"newEntity":{"elasticBandwidth":300},"oldEntity":{"elasticBandwidth":300}}`
   * 
   * 
   * When **OpAction** is **5**, the operation parameters have the following structure:
   * - **bandwidth**: Integer. The burstable protection bandwidth. Unit: Gbit/s.
   * - **count**: Integer. The number of anti-DDoS mitigation plans.
   * - **deductCount**: Integer. The number of offset anti-DDoS mitigation plans.
   * - **expireTime**: Long. The expiration time of the anti-DDoS mitigation plan. This value is a UNIX timestamp. Unit: milliseconds.
   * - **instanceId**: String. The instance ID of the Anti-DDoS Pro and Anti-DDoS Premium instance.
   * - **peakFlow**: Integer. The peak traffic. Unit: bit/s.
   * 
   *     Example: `{"newEntity":{"bandwidth":100,"count":4,"deductCount":1,"expireTime":1616299196000,"instanceId":"ddoscoo-cn-v641kpmq****","peakFlow":751427000}}`
   * 
   * 
   * When **OpAction** is **8**, the operation parameters have the following structure:
   * - **instanceId**: String. The instance ID of the ECS instance whose IP address is changed.
   * 
   *     Example: `{"newEntity":{"instanceId":"i-wz9h6nc313zptbqn****"}}`	
   * 	
   * 
   * When **OpAction** is **9**, the operation parameters have the following structure:
   * - **actionMethod**: String. The operation method. Value: **undo**, which indicates Unblock (deactivation of blackhole filtering).
   * 
   *     Example: `{"newEntity":{"actionMethod":"undo"}}`	
   * 	
   * 
   * When **OpAction** is **10**, the operation parameters have the following structure:
   * - **actionMethod**: String. The operation method. Valid values:
   *     - **do**: Enable near-origin traffic diversion.
   *     - **undo**: Disable near-origin traffic diversion.
   * - **lines**: Array. The line types. Valid values:
   *     - **ct**: China Telecom outside China line
   *     - **cut**: China Unicom outside China line
   * 
   *     Example: `{"newEntity":{"actionMethod":"undo","lines":["ct"]}}`
   * 
   * 
   * When **OpAction** is **11**, there are no operation parameters and the operation description is empty.
   * 
   * @example
   * {"newEntity":{"actionMethod":"undo"}}
   */
  opDesc?: string;
  static names(): { [key: string]: string } {
    return {
      entityObject: 'EntityObject',
      entityType: 'EntityType',
      gmtCreate: 'GmtCreate',
      opAccount: 'OpAccount',
      opAction: 'OpAction',
      opDesc: 'OpDesc',
    };
  }

  static types(): { [key: string]: any } {
    return {
      entityObject: 'string',
      entityType: 'number',
      gmtCreate: 'number',
      opAccount: 'string',
      opAction: 'number',
      opDesc: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeOpEntitiesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The operation log records.
   */
  opEntities?: DescribeOpEntitiesResponseBodyOpEntities[];
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * FB24D70C-71F5-4000-8CD8-22CDA0C53CD1
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of operation records.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      opEntities: 'OpEntities',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      opEntities: { 'type': 'array', 'itemType': DescribeOpEntitiesResponseBodyOpEntities },
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.opEntities)) {
      $dara.Model.validateArray(this.opEntities);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

