// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeDiagnosticResultRequest extends $dara.Model {
  /**
   * @remarks
   * The diagnostic ID. This parameter is required. If you do not specify this parameter, the API returns an error. You can obtain the ID from the response of the CreateDiagnosticTask operation when you create a diagnostic task, or by calling the ListDiagnosticResults operation to query existing diagnostic tasks.
   * 
   * @example
   * diag-i151942361720577788844
   */
  diagnosticId?: string;
  static names(): { [key: string]: string } {
    return {
      diagnosticId: 'DiagnosticId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      diagnosticId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

