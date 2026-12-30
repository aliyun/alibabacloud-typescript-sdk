// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetLineageEvidenceResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The process ID of the lineage evidence, which corresponds to the ProcessId in the request.
   * 
   * @example
   * 202608061234567890
   */
  processId?: string;
  /**
   * @remarks
   * The raw SQL recorded in the evidence, which may contain comments and literals. If the evidence originates from Spark, this field is an empty string.
   * 
   * @example
   * INSERT INTO sales.order_summary SELECT order_id, amount FROM sales.orders
   */
  rawSql?: string;
  static names(): { [key: string]: string } {
    return {
      processId: 'ProcessId',
      rawSql: 'RawSql',
    };
  }

  static types(): { [key: string]: any } {
    return {
      processId: 'string',
      rawSql: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetLineageEvidenceResponseBody extends $dara.Model {
  /**
   * @remarks
   * The details of the lineage evidence. If no corresponding evidence is found, the details are empty.
   */
  data?: GetLineageEvidenceResponseBodyData;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 1AD222E9-E606-4A42-BF6D-8A4442913CEF
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: GetLineageEvidenceResponseBodyData,
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

