// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetSasContainerWebDefenseRuleCriteriaResponseBodyCriteriaList extends $dara.Model {
  /**
   * @remarks
   * The name of the query condition.
   * 
   * @example
   * name
   */
  name?: string;
  /**
   * @remarks
   * The type of the query condition. Valid values:
   * - **input**: Input type. Indicates that you must manually enter the query content when using this query condition.
   * - **select**: Selection type. Indicates that you must select an option from the list of options (the **Values** parameter) when using this query condition.
   * 
   * @example
   * select
   */
  type?: string;
  /**
   * @remarks
   * The values of the options when **Type** is set to **select**.
   * > If **Type** is set to **input**, this parameter is empty.
   * 
   * @example
   * athor_bid
   */
  values?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'Name',
      type: 'Type',
      values: 'Values',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      type: 'string',
      values: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSasContainerWebDefenseRuleCriteriaResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of query criteria.
   */
  criteriaList?: GetSasContainerWebDefenseRuleCriteriaResponseBodyCriteriaList[];
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * F8B6F758-BCD4-597A-8A2C-DA5A552C****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      criteriaList: 'CriteriaList',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      criteriaList: { 'type': 'array', 'itemType': GetSasContainerWebDefenseRuleCriteriaResponseBodyCriteriaList },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.criteriaList)) {
      $dara.Model.validateArray(this.criteriaList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

