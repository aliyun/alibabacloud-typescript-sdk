// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RunPython3ScriptRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the node in the playbook.
   * 
   * @example
   * python3_3
   */
  nodeName?: string;
  /**
   * @remarks
   * The input parameters for the Python 3 script.
   * 
   * @example
   * {
   *     "input1": "xx.xx.xx.xx",
   *     "input2": "7d"
   * }
   */
  params?: string;
  /**
   * @remarks
   * The UUID of the playbook.
   * > You can call the [DescribePlaybooks](~~DescribePlaybooks~~) operation to obtain this parameter.
   * >
   * > When you call this operation, you must specify both PlaybookUuid and NodeName to locate the Python 3 node to be executed in the playbook.
   * 
   * @example
   * 8baa6cff-319e-4ede-97bc-xxxxxxx
   */
  playbookUuid?: string;
  /**
   * @remarks
   * The Python 3 script. The entry function of the script must be named execute with the signature execute(params), where params is the dictionary parsed from the Params parameter (a JSON string). The script must return a tuple of (success, message, data), which indicates whether the execution is successful, the prompt message, and the returned data.
   * 
   * @example
   * import logging
   * def execute (params):
   *   #ip = params[\"ip\"]
   *   #logging.info("enter execute,ip is "+ip)
   *   success=True
   *   message=\"OK\"
   *   data=[]
   *   return (success,message,data)
   */
  pythonScript?: string;
  /**
   * @remarks
   * The Python version.
   * 
   * @example
   * python2.0
   */
  pythonVersion?: string;
  static names(): { [key: string]: string } {
    return {
      nodeName: 'NodeName',
      params: 'Params',
      playbookUuid: 'PlaybookUuid',
      pythonScript: 'PythonScript',
      pythonVersion: 'PythonVersion',
    };
  }

  static types(): { [key: string]: any } {
    return {
      nodeName: 'string',
      params: 'string',
      playbookUuid: 'string',
      pythonScript: 'string',
      pythonVersion: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

