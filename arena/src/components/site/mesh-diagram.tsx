import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedProps,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import Svg, {
  Circle,
  G,
  Line,
  Path,
  Polygon,
  Rect,
  Text as SvgText,
} from 'react-native-svg';

import { useTheme } from '@/hooks/use-theme';

const AnimatedLine = Animated.createAnimatedComponent(Line);
const AnimatedRect = Animated.createAnimatedComponent(Rect);

type House = { label: string; sharing: boolean; kw: string; solar: boolean };

const TOP: House[] = [
  { label: 'A', sharing: true, kw: '+1.4 kW', solar: true },
  { label: 'B', sharing: false, kw: '−0.8 kW', solar: false },
  { label: 'C', sharing: true, kw: '+0.6 kW', solar: true },
  { label: 'D', sharing: false, kw: '−1.2 kW', solar: false },
];

const BOTTOM: House[] = [
  { label: 'E', sharing: false, kw: '−0.5 kW', solar: false },
  { label: 'F', sharing: true, kw: '+0.9 kW', solar: true },
  { label: 'G', sharing: false, kw: '−0.4 kW', solar: false },
  { label: 'H', sharing: true, kw: '+1.1 kW', solar: false },
];

const COLS = [90, 270, 450, 630];
const ROAD_TOP = 240;
const ROAD_BOTTOM = 300;
const DC_TOP = 215;
const DC_BOTTOM = 325;

export function MeshDiagram() {
  const theme = useTheme();
  const reducedMotion = useReducedMotion();

  const flowForward = useSharedValue(0);
  const flowReverse = useSharedValue(0);
  const nodeOpacity = useSharedValue(1);

  useEffect(() => {
    if (reducedMotion) {
      flowForward.value = 0;
      flowReverse.value = 0;
      nodeOpacity.value = 1;
      return;
    }

    flowForward.value = withRepeat(
      withTiming(-40, { duration: 1400, easing: Easing.linear }),
      -1,
      false
    );
    flowReverse.value = withRepeat(
      withTiming(40, { duration: 1400, easing: Easing.linear }),
      -1,
      false
    );
    nodeOpacity.value = withRepeat(
      withSequence(
        withTiming(0.45, { duration: 1100, easing: Easing.inOut(Easing.ease) }),
        withTiming(1, { duration: 1100, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      false
    );
  }, [flowForward, flowReverse, nodeOpacity, reducedMotion]);

  const forwardLineProps = useAnimatedProps(() => ({
    strokeDashoffset: flowForward.value,
  }));

  const reverseLineProps = useAnimatedProps(() => ({
    strokeDashoffset: flowReverse.value,
  }));

  const pulseNodeProps = useAnimatedProps(() => ({
    opacity: nodeOpacity.value,
  }));

  const renderHome = (x: number, roofBase: number, house: House) => {
    const t = roofBase - 35;
    return (
      <G transform={`translate(${x}, 0)`}>
        <Path
          d={`M0 ${roofBase} L45 ${t} L90 ${roofBase} Z`}
          fill={theme.inkForeground}
          opacity={0.92}
        />
        {house.solar && (
          <Polygon
            points={`50,${t + 5} 82,${roofBase - 4} 73,${roofBase + 3} 41,${t + 12}`}
            fill={theme.accent}
          />
        )}
        <Rect
          x={8}
          y={roofBase}
          width={74}
          height={55}
          fill={theme.inkForeground}
          opacity={0.92}
        />
        <Rect x={36} y={roofBase + 25} width={18} height={30} fill={theme.ink} />
        <Rect x={14} y={roofBase + 10} width={14} height={12} fill={theme.ink} opacity={0.6} />
        <Rect x={62} y={roofBase + 10} width={14} height={12} fill={theme.ink} opacity={0.6} />
        {/* Battery */}
        <Rect x={94} y={roofBase + 12} width={13} height={25} fill={theme.primary} />
        <Rect x={98} y={roofBase + 8} width={5} height={4} fill={theme.primary} />
        {/* Inverter */}
        <Rect x={111} y={roofBase + 12} width={14} height={25} fill={theme.inkForeground} />
        <Path
          d={`M113 ${roofBase + 24} Q116 ${roofBase + 18} 118 ${roofBase + 24} T123 ${roofBase + 24}`}
          fill="none"
          stroke={theme.ink}
          strokeWidth={1}
        />
      </G>
    );
  };

  const renderRouter = (x: number, y: number, dcY: number, house: House) => {
    const cx = x + 45;
    return (
      <G>
        <AnimatedLine
          x1={cx}
          y1={dcY > y ? y + 22 : y}
          x2={cx}
          y2={dcY}
          stroke={house.sharing ? theme.primary : theme.inkMuted}
          strokeWidth={3}
          strokeDasharray="6 6"
          animatedProps={house.sharing ? forwardLineProps : reverseLineProps}
        />
        <Rect x={cx - 17} y={y} width={34} height={22} fill={theme.primary} />
        <AnimatedRect
          x={cx - 11}
          y={y + 9}
          width={22}
          height={3}
          fill={theme.ink}
          animatedProps={pulseNodeProps}
        />
        <Circle cx={cx} cy={dcY} r={6} fill={theme.primary} />
        <SvgText
          x={cx + 26}
          y={y + 10}
          fill={house.sharing ? theme.primary : theme.inkMuted}
          fontSize={11}
          fontWeight="600">
          {house.kw}
        </SvgText>
        <SvgText x={cx + 26} y={y + 24} fill={theme.inkMuted} fontSize={10}>
          {house.sharing ? 'Sharing' : 'Receiving'}
        </SvgText>
      </G>
    );
  };

  const renderTree = (x: number, y: number, key: string) => (
    <G key={key}>
      <Circle cx={x} cy={y} r={11} fill={theme.accent} opacity={0.55} />
      <Circle cx={x + 7} cy={y + 5} r={8} fill={theme.accent} opacity={0.75} />
    </G>
  );

  return (
    <View
      style={[
        styles.wrapper,
        { borderColor: theme.inkBorder, backgroundColor: theme.inkSoft },
      ]}>
      <Svg
        viewBox="0 0 800 560"
        width="100%"
        style={styles.svg}
        accessibilityLabel="ARENA shared backup mesh network diagram showing 8 homes connected to an underground HVDC link and solar carport">
        {/* Perimeter wall */}
        <Rect
          x={6}
          y={6}
          width={788}
          height={514}
          fill="none"
          stroke={theme.inkBorder}
          strokeWidth={2}
          strokeDasharray="2 6"
        />

        {/* Top row */}
        {TOP.map((h, i) => {
          const x = COLS[i] ?? 0;
          return (
            <G key={h.label}>
              <SvgText
                x={x + 45}
                y={40}
                textAnchor="middle"
                fill={theme.inkForeground}
                fontSize={12}
                letterSpacing={1.5}>
                {`HOUSE ${h.label}`}
              </SvgText>
              {renderHome(x, 95, h)}
              <Line
                x1={x + 45}
                y1={150}
                x2={x + 45}
                y2={170}
                stroke={theme.inkMuted}
                strokeWidth={2}
              />
              {renderRouter(x, 170, DC_TOP, h)}
            </G>
          );
        })}
        {[225, 405, 585].map((x) => renderTree(x, 130, `t${x}`))}

        {/* DC links along both sides of road */}
        {[DC_TOP, DC_BOTTOM].map((y) => (
          <G key={y}>
            <Line x1={50} y1={y} x2={750} y2={y} stroke={theme.inkBorder} strokeWidth={8} />
            <AnimatedLine
              x1={50}
              y1={y}
              x2={750}
              y2={y}
              stroke={theme.primary}
              strokeWidth={3}
              strokeDasharray="12 8"
              animatedProps={forwardLineProps}
            />
          </G>
        ))}
        {[50, 750].map((x) => (
          <AnimatedLine
            key={`x${x}`}
            x1={x}
            y1={DC_TOP}
            x2={x}
            y2={DC_BOTTOM}
            stroke={theme.primary}
            strokeWidth={3}
            strokeDasharray="12 8"
            animatedProps={forwardLineProps}
          />
        ))}

        {/* Estate road */}
        <Rect x={0} y={ROAD_TOP} width={800} height={ROAD_BOTTOM - ROAD_TOP} fill={theme.ink} />
        <Line
          x1={70}
          y1={(ROAD_TOP + ROAD_BOTTOM) / 2}
          x2={790}
          y2={(ROAD_TOP + ROAD_BOTTOM) / 2}
          stroke={theme.inkMuted}
          strokeWidth={2}
          strokeDasharray="16 12"
        />
        <SvgText
          x={420}
          y={ROAD_TOP + 20}
          textAnchor="middle"
          fill={theme.inkMuted}
          fontSize={10}
          letterSpacing={3}>
          ESTATE ROAD
        </SvgText>

        {/* Gate */}
        <Rect
          x={0}
          y={ROAD_TOP - 14}
          width={14}
          height={14}
          fill={theme.inkForeground}
          opacity={0.8}
        />
        <Rect
          x={0}
          y={ROAD_BOTTOM}
          width={14}
          height={14}
          fill={theme.inkForeground}
          opacity={0.8}
        />
        <Line
          x1={7}
          y1={ROAD_TOP}
          x2={7}
          y2={ROAD_BOTTOM}
          stroke={theme.brandOrange}
          strokeWidth={4}
          strokeDasharray="4 4"
        />
        <SvgText x={22} y={ROAD_BOTTOM - 8} fill={theme.inkForeground} fontSize={10} letterSpacing={2}>
          GATE
        </SvgText>

        {/* Bottom row */}
        {BOTTOM.map((h, i) => {
          const x = COLS[i] ?? 0;
          return (
            <G key={h.label}>
              {renderRouter(x, 345, DC_BOTTOM, h)}
              <Line
                x1={x + 45}
                y1={367}
                x2={x + 45}
                y2={385}
                stroke={theme.inkMuted}
                strokeWidth={2}
              />
              {renderHome(x, 420, h)}
              <SvgText
                x={x + 45}
                y={500}
                textAnchor="middle"
                fill={theme.inkForeground}
                fontSize={12}
                letterSpacing={1.5}>
                {`HOUSE ${h.label}`}
              </SvgText>
            </G>
          );
        })}
        {[225, 405, 585].map((x) => renderTree(x, 450, `b${x}`))}

        {/* Solar carport */}
        <Line
          x1={755}
          y1={325}
          x2={772}
          y2={398}
          stroke={theme.primary}
          strokeWidth={2}
          strokeDasharray="5 4"
        />
        <Polygon points="744,400 785,400 791,413 738,413" fill={theme.accent} />
        <Line x1={744} y1={413} x2={744} y2={443} stroke={theme.inkForeground} strokeWidth={2} />
        <Line x1={785} y1={413} x2={785} y2={443} stroke={theme.inkForeground} strokeWidth={2} />
        <SvgText x={765} y={462} textAnchor="middle" fill={theme.inkMuted} fontSize={9}>
          SOLAR
        </SvgText>
        <SvgText x={765} y={474} textAnchor="middle" fill={theme.inkMuted} fontSize={9}>
          CARPORT
        </SvgText>

        {/* Legend */}
        <Line
          x1={20}
          y1={543}
          x2={50}
          y2={543}
          stroke={theme.primary}
          strokeWidth={3}
          strokeDasharray="8 5"
        />
        <SvgText x={58} y={547} fill={theme.inkMuted} fontSize={10}>
          Underground HVDC link
        </SvgText>

        <Rect x={215} y={535} width={22} height={15} fill={theme.primary} />
        <SvgText x={245} y={547} fill={theme.inkMuted} fontSize={10}>
          Energy Router + Battery
        </SvgText>

        <Polygon points="420,536 442,536 446,548 416,548" fill={theme.accent} />
        <SvgText x={454} y={547} fill={theme.inkMuted} fontSize={10}>
          Selective solar
        </SvgText>

        <Rect x={575} y={536} width={14} height={14} fill={theme.inkForeground} />
        <SvgText x={597} y={547} fill={theme.inkMuted} fontSize={10}>
          KPLC standby
        </SvgText>
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderWidth: 1,
    padding: 10,
  },
  svg: {
    aspectRatio: 800 / 560,
  },
});
