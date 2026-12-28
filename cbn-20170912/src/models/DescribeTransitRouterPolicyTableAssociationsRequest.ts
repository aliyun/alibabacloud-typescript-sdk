// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeTransitRouterPolicyTableAssociationsRequestFilter extends $dara.Model {
  /**
   * @remarks
   * The filter condition. Valid values:
   * 
   * - **PolicyTableId**: the ID of the policy route table.
   * - **AttachmentId**: the instance ID of the network connectivity instance.
   * - **AssociationId**: the ID of the instance to associate with the policy route table.
   * 
   * By default, multiple filter conditions are evaluated by using the **AND** operator. Only the resources that match all filter conditions are returned.
   * 
   * You can specify up to five filter conditions at a time.
   * 
   * @example
   * CenId
   */
  key?: string;
  /**
   * @remarks
   * The value of the filter condition.
   * 
   * Specify the value based on the **Key**. You can specify multiple values for a **Key**. Multiple values are evaluated by using the **OR** operator. If a resource matches one of the values, the resource matches the filter condition.
   * 
   * You can specify up to five values for a filter condition.
   */
  value?: string[];
  static names(): { [key: string]: string } {
    return {
      key: 'Key',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
      value: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.value)) {
      $dara.Model.validateArray(this.value);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeTransitRouterPolicyTableAssociationsRequest extends $dara.Model {
  /**
   * @remarks
   * The information about the filter conditions. You can specify up to five filter conditions at a time.
   */
  filter?: DescribeTransitRouterPolicyTableAssociationsRequestFilter[];
  /**
   * @remarks
   * The number of entries to return per page in a paged query. Valid values: 1 to 100.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The token for the next query. Valid values:
   * 
   * - If **NextToken** is empty, it indicates that no next query is available.
   * - If **NextToken** returns a value, the value indicates the token used to start the next query.
   * 
   * @example
   * FFmyTO70tTpLG6I3FmYAXGKPd****
   */
  nextToken?: string;
  static names(): { [key: string]: string } {
    return {
      filter: 'Filter',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      filter: { 'type': 'array', 'itemType': DescribeTransitRouterPolicyTableAssociationsRequestFilter },
      maxResults: 'number',
      nextToken: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.filter)) {
      $dara.Model.validateArray(this.filter);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

