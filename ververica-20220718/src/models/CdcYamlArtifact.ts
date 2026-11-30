// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CdcYamlArtifact extends $dara.Model {
  /**
   * @remarks
   * The full URL paths of additional dependency files.
   */
  additionalDependencies?: string[];
  /**
   * @remarks
   * The code for the data ingestion job.
   * 
   * @example
   * source:
   *   type: mysql
   *   name: MySQL Source
   *   host: localhost
   *   port: 3306
   *   username: admin
   *   password: <yourPassword>
   *   tables: mydb.orders
   * sink:
   *   type: paimon
   *   name: Paimon Sink
   *   catalog.properties.metastore: filesystem
   *   catalog.properties.warehouse: /path/warehouse
   */
  cdcYaml?: string;
  static names(): { [key: string]: string } {
    return {
      additionalDependencies: 'additionalDependencies',
      cdcYaml: 'cdcYaml',
    };
  }

  static types(): { [key: string]: any } {
    return {
      additionalDependencies: { 'type': 'array', 'itemType': 'string' },
      cdcYaml: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.additionalDependencies)) {
      $dara.Model.validateArray(this.additionalDependencies);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

