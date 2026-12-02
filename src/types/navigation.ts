import type { CompositeScreenProps, NavigatorScreenParams } from '@react-navigation/native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

export type GruposStackParamList = {
  GruposList: undefined;
  GrupoDetail: { grupoId: string };
};

export type NinosStackParamList = {
  NinosList: undefined;
  NinoDetail: { ninoId: string };
};

export type MaterialesStackParamList = {
  MaterialesList: undefined;
  MaterialDetail: { materialId: string };
  MaterialForm: undefined;
};

export type AvisosStackParamList = {
  AvisosList: undefined;
  AvisoDetail: { avisoId: number };
  AvisoForm: undefined;
  AvisoEdit: { avisoId: number };
  Ajustes: undefined;
};

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

export type RootTabParamList = {
  InicioTab: undefined;
  GruposTab: NavigatorScreenParams<GruposStackParamList>;
  NinosTab: NavigatorScreenParams<NinosStackParamList>;
  MaterialesTab: NavigatorScreenParams<MaterialesStackParamList>;
  AvisosTab: NavigatorScreenParams<AvisosStackParamList>;
  ContactoTab: undefined;
  PerfilTab: undefined; // oculta en la barra: se abre desde Inicio y Ajustes
};

export type RootTabScreenProps<T extends keyof RootTabParamList> = BottomTabScreenProps<RootTabParamList, T>;

export type GruposStackScreenProps<T extends keyof GruposStackParamList> = CompositeScreenProps<
  NativeStackScreenProps<GruposStackParamList, T>,
  BottomTabScreenProps<RootTabParamList>
>;

export type MaterialesStackScreenProps<T extends keyof MaterialesStackParamList> = CompositeScreenProps<
  NativeStackScreenProps<MaterialesStackParamList, T>,
  BottomTabScreenProps<RootTabParamList>
>;

export type NinosStackScreenProps<T extends keyof NinosStackParamList> = CompositeScreenProps<
  NativeStackScreenProps<NinosStackParamList, T>,
  BottomTabScreenProps<RootTabParamList>
>;

export type AvisosStackScreenProps<T extends keyof AvisosStackParamList> = CompositeScreenProps<
  NativeStackScreenProps<AvisosStackParamList, T>,
  BottomTabScreenProps<RootTabParamList>
>;

export type AuthStackScreenProps<T extends keyof AuthStackParamList> = NativeStackScreenProps<AuthStackParamList, T>;
