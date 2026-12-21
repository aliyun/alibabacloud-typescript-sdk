// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


/**
 */
export class CreateDataAssetRequestDataAssetList extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable data auditing. This parameter applies only to assets that support data auditing. Valid values:
   * 
   * - `Enable`: enables data auditing.
   * - `Disable`: disables data auditing.
   * 
   * Omit this field if you do not need to configure this feature.
   * 
   * @example
   * Enable
   */
  auditStatus?: string;
  /**
   * @remarks
   * Specifies whether to enable configuration risk detection. This parameter applies only to assets that support configuration risk detection. Valid values:
   * 
   * - `Enable`: enables configuration risk detection.
   * - `Disable`: disables configuration risk detection.
   * 
   * Omit this field if you do not need to configure this feature.
   * 
   * @example
   * Enable
   */
  configRiskStatus?: string;
  /**
   * @remarks
   * The names of the databases involved in this authorization. Separate multiple names with commas (,). This parameter is required when you enable sensitive data detection for assets that require manual database specification.
   * 
   * @example
   * sales,inventory
   */
  dbNames?: string;
  /**
   * @remarks
   * Specifies whether to enable data detection and response (DDR). This parameter applies only to assets that support DDR. Valid values:
   * 
   * - `Enable`: enables data detection and response.
   * - `Disable`: disables data detection and response.
   * 
   * Omit this field if you do not need to configure this feature.
   * 
   * @example
   * Enable
   */
  ddrStatus?: string;
  /**
   * @remarks
   * The engine type of the destination database.
   * 
   * - For a self-managed database on ECS (`ProductCode=SelfDB` or `ProductId=6`), specify both `EngineType` and `Port` when you grant authorization for the database. For self-managed database detection, you can specify `MySQL`, `SQLServer`, `PostgreSQL`, or `Oracle` based on the actual engine.
   * - For an ApsaraDB instance, this parameter can be omitted if the engine type is included in the synchronized instance metadata. If you manually enable sensitive data detection and the engine type cannot be obtained from the asset metadata, specify the actual engine, such as `MongoDB`.
   * - For assets such as OSS that do not require database connections, this parameter is not required.
   * 
   * @example
   * MySQL
   */
  engineType?: string;
  /**
   * @remarks
   * Specifies whether to enable sensitive data detection. Valid values:
   * 
   * - `Enable`: enables sensitive data detection.
   * - `Disable`: disables sensitive data detection.
   * 
   * Omit this field if you do not need to configure this feature.
   * 
   * @example
   * Enable
   */
  identifyStatus?: string;
  /**
   * @remarks
   * Specifies whether to automatically enable sensitive data detection for databases that are subsequently added to the instance. This parameter applies only to database instances that support automatic authorization. Valid values:
   * 
   * - `true`: automatically authorizes newly added databases.
   * - `false`: disables automatic authorization for newly added databases.
   */
  incrementDbAutoAuth?: boolean;
  /**
   * @remarks
   * The identifier of the asset in the source product. This parameter is required. For example, specify the bucket name for OSS, the project name for MaxCompute, and the instance ID for RDS.
   * 
   * @example
   * example-dsc-bucket
   */
  instanceId?: string;
  /**
   * @remarks
   * Specifies whether to initiate a scan immediately after sensitive data detection is enabled. Valid values:
   * 
   * - `true`: initiates a scan immediately.
   * - `false`: does not initiate an immediate scan for this authorization.
   */
  instantlyScan?: boolean;
  /**
   * @remarks
   * The password of the database account used when you manually authorize sensitive data detection. This parameter is usually specified together with `UserName`. This parameter can be omitted if existing authorization credentials meet the reuse conditions. The example value is fictitious.
   * 
   * @example
   * Example-DbPassword-2026!
   */
  password?: string;
  /**
   * @remarks
   * The actual listening port of the destination database.
   * 
   * - For a self-managed database on ECS (`ProductCode=SelfDB` or `ProductId=6`), specify both `Port` and `EngineType` to locate the destination database under the instance when you grant authorization for the database. For example, if MySQL listens on port `3306`, specify `3306`.
   * - For an ApsaraDB instance, this parameter can be omitted if the port is included in the synchronized instance metadata. If you manually enable sensitive data detection and synchronization has not been performed for the specified database or the service cannot obtain the port, you must specify the actual port. For OceanBase, the connection port is obtained by tenant and can be omitted.
   * - For assets such as OSS that do not require database connections, this parameter is not required.
   * 
   * @example
   * 3306
   */
  port?: number;
  /**
   * @remarks
   * The code of the product to which the data asset belongs. This parameter is required if `ProductId` is not specified. Common valid values include `ODPS` (MaxCompute), `OSS`, `ADS` (AnalyticDB for MySQL), `OTS` (Tablestore), `RDS`, `SelfDB` (self-managed database on ECS), `DRDS` (PolarDB-X), `POLARDB`, `GPDB` (AnalyticDB for PostgreSQL), `OB` (OceanBase), `MongoDB`, `Redis`, `PolarDBX2` (PolarDB-X 2.0), `SLS`, `CPFS`, `Lindorm`, and `NAS`. The features that can be enabled depend on the asset type.
   * 
   * @example
   * OSS
   */
  productCode?: string;
  /**
   * @remarks
   * The numeric ID of the product to which the data asset belongs. If both `ProductCode` and `ProductId` are specified, `ProductId` takes precedence. Common valid values and their mappings are as follows:
   * 
   * - `1` (`ODPS`), `2` (`OSS`), `3` (`ADS`), `4` (`OTS`), `5` (`RDS`), and `6` (`SelfDB`).
   * - `7` (`DRDS`), `8` (`POLARDB`), `9` (`GPDB`), `10` (`OB`), and `11` (`MongoDB`).
   * - `25` (`Redis`), `27` (`PolarDBX2`), `28` (`SLS`), `29` (`CPFS`), `30` (`Lindorm`), and `32` (`NAS`).
   * 
   * @example
   * 2
   */
  productId?: number;
  /**
   * @remarks
   * The database account used when you manually authorize sensitive data detection. This parameter is usually specified together with `Password`. This parameter can be omitted for assets that support one-click authorization and use automatic connections.
   * 
   * @example
   * dsc_reader
   */
  userName?: string;
  static names(): { [key: string]: string } {
    return {
      auditStatus: 'AuditStatus',
      configRiskStatus: 'ConfigRiskStatus',
      dbNames: 'DbNames',
      ddrStatus: 'DdrStatus',
      engineType: 'EngineType',
      identifyStatus: 'IdentifyStatus',
      incrementDbAutoAuth: 'IncrementDbAutoAuth',
      instanceId: 'InstanceId',
      instantlyScan: 'InstantlyScan',
      password: 'Password',
      port: 'Port',
      productCode: 'ProductCode',
      productId: 'ProductId',
      userName: 'UserName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      auditStatus: 'string',
      configRiskStatus: 'string',
      dbNames: 'string',
      ddrStatus: 'string',
      engineType: 'string',
      identifyStatus: 'string',
      incrementDbAutoAuth: 'boolean',
      instanceId: 'string',
      instantlyScan: 'boolean',
      password: 'string',
      port: 'number',
      productCode: 'string',
      productId: 'number',
      userName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateDataAssetRequest extends $dara.Model {
  /**
   * @remarks
   * The list of data assets to be authorized. The list must contain at least one item. Each item must provide `InstanceId` and specify the asset type by using `ProductCode` or `ProductId`.
   */
  dataAssetList?: CreateDataAssetRequestDataAssetList[];
  /**
   * @remarks
   * The language code used in the request. Example for Simplified Chinese: `zh_cn`.
   * 
   * @example
   * zh_cn
   */
  lang?: string;
  static names(): { [key: string]: string } {
    return {
      dataAssetList: 'DataAssetList',
      lang: 'Lang',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataAssetList: { 'type': 'array', 'itemType': CreateDataAssetRequestDataAssetList },
      lang: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.dataAssetList)) {
      $dara.Model.validateArray(this.dataAssetList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

