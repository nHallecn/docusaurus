/**
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
// @vitest-environment jsdom
import {describe, expect, it, vi} from 'vitest';
import type {ComponentProps} from 'react';
import {render, screen} from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import Heading from '../index';

vi.mock('@docusaurus/Translate', () => ({
  translate: ({message}: {message: string}, {heading}: {heading: string}) =>
    message.replace('{heading}', heading),
}));

vi.mock('@docusaurus/theme-common', () => ({
  useAnchorTargetClassName: () => undefined,
}));

vi.mock('@docusaurus/useBrokenLinks', () => ({
  default: () => ({collectAnchor: vi.fn()}),
}));

vi.mock('@docusaurus/Link', () => ({
  default: ({to, children, ...props}: ComponentProps<'a'> & {to: string}) => (
    // eslint-disable-next-line @docusaurus/no-html-links
    <a href={to} {...props}>
      {children}
    </a>
  ),
}));

describe('Heading', () => {
  it('does not include the permalink label in the heading name', () => {
    render(
      <Heading as="h2" id="accessible-heading">
        Accessible heading
      </Heading>,
    );

    expect(
      screen.getByRole('heading', {name: 'Accessible heading'}),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', {name: 'Direct link to Accessible heading'}),
    ).toHaveAttribute('href', '#accessible-heading');
  });
});
