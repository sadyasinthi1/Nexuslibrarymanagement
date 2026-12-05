import React from 'react';
export function summarizeBooks(books) {
  return { total: books.length, available: books.filter(b => b.status === 'Available').length, borrowed: books.filter(b => b.status === 'Borrowed').length };
}
export function BookStats({ books }) {
  const stats = summarizeBooks(books);
  return React.createElement('div', {className:'stats'}, ...[['Total books',stats.total],['Available',stats.available],['Borrowed',stats.borrowed]].map(([label,value]) => React.createElement('div',{key:label},React.createElement('small',null,label),React.createElement('strong',null,value))));
}
