// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


/**
 */
export class CreateAnalyzerRequestConfigurationOverPrivilegedConfiguration extends $dara.Model {
  /**
   * @remarks
   * The dormant storage period. Default value: 90 days. Valid values: 1 to 365 days.
   * 
   * @example
   * 90
   */
  unusedAccessAge?: number;
  static names(): { [key: string]: string } {
    return {
      unusedAccessAge: 'UnusedAccessAge',
    };
  }

  static types(): { [key: string]: any } {
    return {
      unusedAccessAge: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateAnalyzerRequestConfiguration extends $dara.Model {
  /**
   * @remarks
   * The configuration information for the OverPrivileged type.
   */
  overPrivilegedConfiguration?: CreateAnalyzerRequestConfigurationOverPrivilegedConfiguration;
  static names(): { [key: string]: string } {
    return {
      overPrivilegedConfiguration: 'OverPrivilegedConfiguration',
    };
  }

  static types(): { [key: string]: any } {
    return {
      overPrivilegedConfiguration: CreateAnalyzerRequestConfigurationOverPrivilegedConfiguration,
    };
  }

  validate() {
    if(this.overPrivilegedConfiguration && typeof (this.overPrivilegedConfiguration as any).validate === 'function') {
      (this.overPrivilegedConfiguration as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateAnalyzerRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the Analyzer.
   * 
   * This parameter is required.
   * 
   * @example
   * MyAnalyzer
   */
  analyzerName?: string;
  /**
   * @remarks
   * The configuration information of the Analyzer instance.
   */
  configuration?: CreateAnalyzerRequestConfiguration;
  /**
   * @remarks
   * The scan scope of the Analyzer. Valid values:
   * - Account: account
   * - ResourceDirectory: resource directory
   * 
   * @example
   * Account
   */
  scope?: string;
  /**
   * @remarks
   * The type of the Analyzer. Valid values:
   * - ExternalAccess: external access
   * - OverPrivileged: over-privileged access
   * 
   * @example
   * ExternalAccess
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      analyzerName: 'AnalyzerName',
      configuration: 'Configuration',
      scope: 'Scope',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      analyzerName: 'string',
      configuration: CreateAnalyzerRequestConfiguration,
      scope: 'string',
      type: 'string',
    };
  }

  validate() {
    if(this.configuration && typeof (this.configuration as any).validate === 'function') {
      (this.configuration as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

