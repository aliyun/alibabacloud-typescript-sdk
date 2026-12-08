// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TriggerPlaybookRequest extends $dara.Model {
  /**
   * @remarks
   * The input parameters of the playbook, which are formatted as a JSON character string. The structure depends on the input parameter settings of the target playbook. Before you call this operation, call DescribePlaybooks to obtain the PlaybookUuid, and then call DescribePlaybookInputOutput to obtain the InputParams of the playbook, including the names, types, and whether the input fields are required. Then, construct the JSON character string based on the field names.
   * 
   * This parameter is required.
   * 
   * @example
   * {
   *     "input1": "xx.xx.xx.xx",
   *     "input2": "7d"
   * }
   */
  inputParam?: string;
  /**
   * @remarks
   * The UUID of the playbook.
   * > You can call the [DescribePlaybooks](~~DescribePlaybooks~~) operation to query this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 2a687089-d4dd-47d4-9709-xxxxxxxx
   */
  playbookUuid?: string;
  static names(): { [key: string]: string } {
    return {
      inputParam: 'InputParam',
      playbookUuid: 'PlaybookUuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      inputParam: 'string',
      playbookUuid: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

