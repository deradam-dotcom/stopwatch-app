import { formatTime } from '@/lib/time';

describe('formatTime', () => {
  it('should format zero milliseconds correctly', () => {
    const result = formatTime(0);
    expect(result).toEqual({ minutes: '00', seconds: '00', milliseconds: '00' });
  });

  it('should format seconds correctly', () => {
    const result = formatTime(5000);
    expect(result).toEqual({ minutes: '00', seconds: '05', milliseconds: '00' });
  });

  it('should format minutes and seconds correctly', () => {
    const result = formatTime(125000);
    expect(result).toEqual({ minutes: '02', seconds: '05', milliseconds: '00' });
  });

  it('should format milliseconds correctly', () => {
    const result = formatTime(1234);
    expect(result).toEqual({ minutes: '00', seconds: '01', milliseconds: '23' });
  });

  it('should handle large values', () => {
    const result = formatTime(3661230);
    expect(result).toEqual({ minutes: '61', seconds: '01', milliseconds: '23' });
  });

  it('should pad single digit values with leading zeros', () => {
    const result = formatTime(3050);
    expect(result).toEqual({ minutes: '00', seconds: '03', milliseconds: '05' });
  });
});
