// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { UpdateJobField } from "./UpdateJobField";


export class UpdateJobContext extends $dara.Model {
  /**
   * @remarks
   * The array of UpdateJob asynchronous operation records. Only the most recent record of each operation type is returned.
   * 
   * @example
   * [
   * 	{
   * 		"Status": "Succeeded",
   * 		"Field": "HotReplace",
   * 		"OperationId": "operxxx",
   * 		"ReasonMessage": "",
   * 		"ExpectedValue": "[\"dlcxxx-master-0\",\"dlcxxx-worker-0\"]",
   * 		"ReasonCode": "Completed"
   * 	}
   * ]
   */
  updateJobFields?: UpdateJobField[];
  static names(): { [key: string]: string } {
    return {
      updateJobFields: 'UpdateJobFields',
    };
  }

  static types(): { [key: string]: any } {
    return {
      updateJobFields: { 'type': 'array', 'itemType': UpdateJobField },
    };
  }

  validate() {
    if(Array.isArray(this.updateJobFields)) {
      $dara.Model.validateArray(this.updateJobFields);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

