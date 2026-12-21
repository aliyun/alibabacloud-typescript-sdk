// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListIntegrationPolicyResourcesRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the addon release.
   * 
   * @example
   * Environment
   */
  kind?: string;
  /**
   * @remarks
   * The label selector.
   * 
   * @example
   * {"app":"cms-exporter"}
   */
  labelSelectors?: { [key: string]: string };
  /**
   * @remarks
   * The name of the workspace.
   * 
   * @example
   * plugin-test-not-delete-default
   */
  namespace?: string;
  static names(): { [key: string]: string } {
    return {
      kind: 'kind',
      labelSelectors: 'labelSelectors',
      namespace: 'namespace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      kind: 'string',
      labelSelectors: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      namespace: 'string',
    };
  }

  validate() {
    if(this.labelSelectors) {
      $dara.Model.validateMap(this.labelSelectors);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

