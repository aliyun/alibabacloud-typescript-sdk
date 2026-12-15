// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpsertContextModelRequest extends $dara.Model {
  /**
   * @remarks
   * The list of elements to be created or updated. Elements with the exact same type, domain, and name are replaced entirely rather than merged field by field. This operation only writes elements and does not delete any existing elements.
   * 
   * @example
   * [{
   * 	"kind": "log_set",
   * 	"metadata": {
   * 		"name": "orders_log",
   * 		"domain": "sls"
   * 	},
   * 	"spec": {
   * 		"fields": [{
   * 			"name": "order_id",
   * 			"type": "string"
   * 		}, {
   * 			"name": "amount",
   * 			"type": "double"
   * 		}]
   * 	}
   * }]
   */
  elements?: { [key: string]: any }[];
  static names(): { [key: string]: string } {
    return {
      elements: 'elements',
    };
  }

  static types(): { [key: string]: any } {
    return {
      elements: { 'type': 'array', 'itemType': { 'type': 'map', 'keyType': 'string', 'valueType': 'any' } },
    };
  }

  validate() {
    if(Array.isArray(this.elements)) {
      $dara.Model.validateArray(this.elements);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

