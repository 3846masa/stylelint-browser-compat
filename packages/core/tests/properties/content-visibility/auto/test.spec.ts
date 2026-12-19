import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'safari 18.5-18.7' }],
  reject: [
    {
      code: stripIndent`
        #id {
          content-visibility: auto;
        }
      `,
      column: 23,
      endColumn: 27,
      endLine: 2,
      line: 2,
      message: messages.partiallySupported(
        'properties.content-visibility.auto',
        '"auto" value specified as content-visibility',
        'Safari 18.5-18.7',
        'Skipped content is not findable via find-in-page.',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/content-visibility',
      ),
    },
  ],
});
