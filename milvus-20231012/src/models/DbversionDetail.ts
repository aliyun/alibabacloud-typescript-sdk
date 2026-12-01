// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


/**
 */
export class DBVersionDetailSpecsComponentSpecs extends $dara.Model {
  /**
   * @remarks
   * The default number of replicas for the component.
   * 
   * @example
   * 2
   */
  defaultReplicas?: number;
  /**
   * @remarks
   * The maximum number of replicas allowed for the component.
   * 
   * @example
   * 50
   */
  maxReplicas?: number;
  /**
   * @remarks
   * The minimum number of replicas allowed for the component.
   * 
   * @example
   * 1
   */
  minReplicas?: number;
  /**
   * @remarks
   * The name of the component.
   * 
   * @example
   * query
   */
  name?: string;
  /**
   * @remarks
   * The list of specifications supported by the component.
   */
  specs?: string[];
  /**
   * @remarks
   * The step size for adjusting the number of component replicas.
   * 
   * @example
   * 1
   */
  step?: number;
  /**
   * @remarks
   * The type of the component.
   * 
   * @example
   * perf
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      defaultReplicas: 'defaultReplicas',
      maxReplicas: 'maxReplicas',
      minReplicas: 'minReplicas',
      name: 'name',
      specs: 'specs',
      step: 'step',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      defaultReplicas: 'number',
      maxReplicas: 'number',
      minReplicas: 'number',
      name: 'string',
      specs: { 'type': 'array', 'itemType': 'string' },
      step: 'number',
      type: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.specs)) {
      $dara.Model.validateArray(this.specs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DBVersionDetailSpecs extends $dara.Model {
  /**
   * @remarks
   * The list of component specification configurations.
   */
  componentSpecs?: DBVersionDetailSpecsComponentSpecs[];
  /**
   * @remarks
   * Specifies whether high-availability deployment is supported.
   */
  isHA?: boolean;
  /**
   * @remarks
   * Specifies whether standalone deployment is supported.
   */
  isStandalone?: boolean;
  /**
   * @remarks
   * Specifies whether Standalone Pro deployment is supported.
   */
  isStandalonePro?: boolean;
  /**
   * @remarks
   * The zone deployment mode supported by the specification.
   * 
   * @example
   * single
   */
  zoneMode?: string;
  static names(): { [key: string]: string } {
    return {
      componentSpecs: 'componentSpecs',
      isHA: 'isHA',
      isStandalone: 'isStandalone',
      isStandalonePro: 'isStandalonePro',
      zoneMode: 'zoneMode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      componentSpecs: { 'type': 'array', 'itemType': DBVersionDetailSpecsComponentSpecs },
      isHA: 'boolean',
      isStandalone: 'boolean',
      isStandalonePro: 'boolean',
      zoneMode: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.componentSpecs)) {
      $dara.Model.validateArray(this.componentSpecs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DBVersionDetail extends $dara.Model {
  /**
   * @remarks
   * The list of specifications supported by the database version.
   */
  specs?: DBVersionDetailSpecs[];
  /**
   * @remarks
   * The status of the database version.
   * 
   * @example
   * normal
   */
  status?: string;
  /**
   * @remarks
   * The database version.
   * 
   * @example
   * 2.4
   */
  version?: string;
  static names(): { [key: string]: string } {
    return {
      specs: 'specs',
      status: 'status',
      version: 'version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      specs: { 'type': 'array', 'itemType': DBVersionDetailSpecs },
      status: 'string',
      version: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.specs)) {
      $dara.Model.validateArray(this.specs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

