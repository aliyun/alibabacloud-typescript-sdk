// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListIntegrationPolicyResourcesShrinkRequest extends $dara.Model {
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
  labelSelectorsShrink?: string;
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
      labelSelectorsShrink: 'labelSelectors',
      namespace: 'namespace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      kind: 'string',
      labelSelectorsShrink: 'string',
      namespace: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

