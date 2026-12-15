// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ResolveModelAmbiguity extends $dara.Model {
  /**
   * @remarks
   * The list of candidate options. The structure is **determined by the type field**. Both structures include an id field (such as o1 or o2) for the caller to return the selection. When type is semantic, each item contains exactly four fields: id, label, description, and context. The context field is isomorphic to the top-level context in the response (**note that the candidate option itself is not the context, but a wrapper around it**). When type is data_source, each item contains exactly two fields: id and dataSource. The physical coordinates are embedded in the dataSource field (including region, project, and logstore) and **are not placed directly at the top level of the candidate option**. Each item is an **open object**. The server may add or remove fields as the semantic layer evolves. Read the fields as needed and tolerate unknown fields.
   * 
   * This parameter is required.
   * 
   * @example
   * [{"id": "o1", "dataSource": {"region": "cn-hangzhou", "project": "order-logs-a", "logstore": "orders"}}, {"id": "o2", "dataSource": {"region": "cn-hangzhou", "project": "order-logs-b", "logstore": "orders"}}]
   */
  options?: { [key: string]: any }[];
  /**
   * @remarks
   * The clarification question for the caller. You can display this question directly to users or downstream agents to make a selection from the options.
   * 
   * This parameter is required.
   * 
   * @example
   * Select the data source to use for this query
   */
  question?: string;
  /**
   * @remarks
   * The ambiguity type. Valid values: semantic (the question semantically points to multiple candidate contexts) and data_source (the semantics are unique, but correspond to multiple physical data source coordinates). Note that the data_source value of this field is different from the dataSource field at the top level of the response.
   * 
   * This parameter is required.
   * 
   * @example
   * data_source
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      options: 'options',
      question: 'question',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      options: { 'type': 'array', 'itemType': { 'type': 'map', 'keyType': 'string', 'valueType': 'any' } },
      question: 'string',
      type: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.options)) {
      $dara.Model.validateArray(this.options);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

