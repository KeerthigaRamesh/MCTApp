import { useEffect, useRef } from 'react';
import Pusher from 'pusher-js/react-native';

const PUSHER_APP_KEY = 'qazxswedc';
const CHANNEL_NAME = 'auction-channel';
const EVENT_NAME = 'AuctionUpdated';

export const usePusher = ({ auctionStatus, chitId, onLiveAuction }) => {
  const pusherRef = useRef(null);

  // Use refs to always have latest props inside async callbacks
  const auctionStatusRef = useRef(auctionStatus);
  const chitIdRef = useRef(chitId);
  const liveAuctionRef = useRef(onLiveAuction);

  //console.log('📦 Passing liveAuction to usePusher:', onLiveAuction +" ref "+liveAuctionRef);


  useEffect(() => {
    auctionStatusRef.current = auctionStatus;
    chitIdRef.current = chitId;
    liveAuctionRef.current = onLiveAuction;
  }, [auctionStatus, chitId, onLiveAuction]);

  useEffect(() => {
    if (pusherRef.current) return; // already connected

   const pusher = new Pusher('qazxswedc', {
  cluster: 'mt1',
  wsHost: 'soketi.proz.in',
  wsPort: 6001,
  forceTLS: false,
  disableStats: true,
  enabledTransports: ['ws'],
});

    const channel = pusher.subscribe(CHANNEL_NAME);

    channel.bind(EVENT_NAME, (data) => {
     // console.log('📩 Pusher message received:', data);

      const message = data?.data?.message;
      if (!message || !Array.isArray(message.auction_list)) {
     //   console.log('❌ No valid auction_list found in message');
        return;
      }

      // Log all chit_ids
      message.auction_list.forEach((auctionItem, index) => {
      //  console.log(`🔢 Auction ${index + 1}: chit_id=${auctionItem.chit_id}`);
      });


      const status = auctionStatusRef.current;
 
 //&& message.chit_id === currentChitId
      if ((status === 'started' || status === 'restarted') ) {
        console.log('✅ Conditions met — calling liveAuction');
          console.log('🎯 liveAuctionRef.current =', liveAuctionRef.current);

        liveAuctionRef.current?.();
      } else {
        console.log('🚫 Conditions not met — no callback');
      }
    });
    channel.bind_global((eventName, data) => {
    //  console.log(`🌐 Global event on channel ${CHANNEL_NAME}: ${eventName}`, data);
    });

    pusher.connection.bind('connected', () => {
     // console.log('✅ Pusher connected');
    });

    pusher.connection.bind('error', (err) => {
      //console.error('⚠️ Pusher error:', err);
    });

    pusherRef.current = { pusher, channel };

    return () => {
      channel.unbind_all();
      pusher.unsubscribe(CHANNEL_NAME);
      pusher.disconnect();
      pusherRef.current = null;
    //  console.log('🔌 Pusher disconnected');
    };
  }, []);
};
