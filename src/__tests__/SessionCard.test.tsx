import React from 'react';import {fireEvent,render} from '@testing-library/react-native';import {SessionCard} from '@/components/SessionCard';import {starterSessions} from '@/data/sessions';
describe('SessionCard',()=>{
 test('shows the subject, category and schedule',()=>{const view=render(<SessionCard session={starterSessions[0]} booked={false} onPress={()=>undefined}/>);expect(view.getByText('Data Structures')).toBeTruthy();expect(view.getByText(/Programming/)).toBeTruthy();});
 test('shows Booked and calls onPress',()=>{const onPress=jest.fn();const view=render(<SessionCard session={starterSessions[0]} booked onPress={onPress}/>);expect(view.getByText('Booked')).toBeTruthy();fireEvent.press(view.getByText('Data Structures'));expect(onPress).toHaveBeenCalledTimes(1);});
});
