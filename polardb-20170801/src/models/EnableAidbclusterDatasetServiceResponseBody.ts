// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class EnableAIDBClusterDatasetServiceResponseBody extends $dara.Model {
  /**
   * @remarks
   * The dataset management service instance ID.
   * 
   * @example
   * pcs-2ze26***
   */
  DBClusterId?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * C890995A-CF06-4F4D-8DB8-DD26C2******
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      DBClusterId: 'DBClusterId',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      DBClusterId: 'string',
      requestId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

